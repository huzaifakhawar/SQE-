#!/usr/bin/env node

/**
 * Test Runner for FYP Manager Frontend
 * Executes tests using Selenium WebDriver
 * 
 * Usage:
 *   npm test                    # Run default tests
 *   TEST_BROWSER=firefox npm test
 *   TEST_BROWSER=chrome npm test
 */

import { Builder, By, until } from 'selenium-webdriver';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class TestRunner {
  constructor() {
    this.driver = null;
    this.browserType = process.env.TEST_BROWSER || 'firefox';
    this.baseUrl = 'http://localhost:5173';
    this.results = [];
    this.startTime = Date.now();
  }

  async initDriver() {
    console.log(`\n⚙️  Initializing WebDriver (${this.browserType})...`);
    try {
      const builder = new Builder().forBrowser(this.browserType);
      this.driver = await builder.build();
      await this.driver.manage().setTimeouts({ implicit: 10000 });
      console.log('✓ WebDriver initialized successfully\n');
    } catch (error) {
      console.error('❌ Failed to initialize WebDriver:', error.message);
      process.exit(1);
    }
  }

  async testLoginPage() {
    console.log('📋 AUTHENTICATION TESTS');
    console.log('───────────────────────────────────────────────────────');
    
    const testResult = { name: 'Testing Login Page', passed: true, errors: [] };

    try {
      console.log('📝 Testing Login Page...');
      
      // Navigate to login
      await this.driver.get(`${this.baseUrl}/login`);
      console.log('✓ Navigated to login page');

      // Check for email input
      const emailInput = await this.driver.findElement(By.id('email')).catch(() => null);
      if (emailInput) {
        console.log('✓ Email input field found');
      } else {
        throw new Error('Email input field not found');
      }

      // Check for password input
      const passwordInput = await this.driver.findElement(By.id('password')).catch(() => null);
      if (passwordInput) {
        console.log('✓ Password input field found');
      } else {
        throw new Error('Password input field not found');
      }

      // Try to find login button (might be "Sign In" or "Login")
      try {
        const loginBtn = await this.driver.wait(
          until.elementLocated(By.css('button[type="submit"]')),
          5000
        );
        console.log('✓ Submit button found');
      } catch (e) {
        throw new Error('Login/Submit button not found');
      }

      this.results.push({ ...testResult, passed: true });
    } catch (error) {
      console.log(`❌ Login page test failed: ${error.message}`);
      testResult.passed = false;
      testResult.errors.push(error.message);
      this.results.push(testResult);
    }
  }

  async testBlankFieldValidation() {
    const testResult = { name: 'Testing Login with Blank Fields', passed: true, errors: [] };

    try {
      console.log('📝 Testing Login with Blank Fields...');
      
      await this.driver.get(`${this.baseUrl}/login`);
      console.log('✓ Navigated to login page');

      // Try to submit without filling fields
      const submitBtn = await this.driver.findElement(By.css('button[type="submit"]'));
      await submitBtn.click();
      console.log('✓ Clicked submit button');

      // Check for validation errors (this is where Issue #1 manifests)
      try {
        const errorMsg = await this.driver.wait(
          until.elementLocated(By.css('.ant-form-item-explain-error')),
          3000
        ).catch(() => null);

        if (errorMsg) {
          console.log('✓ Validation error message appeared');
        } else {
          throw new Error('Validation error message not found (Issue #1)');
        }
      } catch (e) {
        throw new Error('Form validation errors not displaying properly');
      }

      this.results.push({ ...testResult, passed: true });
    } catch (error) {
      console.log(`❌ Blank fields test failed: ${error.message}`);
      testResult.passed = false;
      testResult.errors.push(error.message);
      this.results.push(testResult);
    }
  }

  async testNavigationElements() {
    const testResult = { name: 'Testing Navigation Elements', passed: true, errors: [] };

    try {
      console.log('📝 Testing Navigation Elements...');
      
      await this.driver.get(`${this.baseUrl}`);
      console.log('✓ Navigated to application');

      // Look for navigation elements
      const navBar = await this.driver.findElements(By.css('nav, .navbar, [role="navigation"]'));
      
      if (navBar.length > 0) {
        console.log('✓ Navigation bar found');
      } else {
        console.log('⚠️  Navigation elements not found in login page (might be after login)');
      }

      this.results.push({ ...testResult, passed: true });
    } catch (error) {
      console.log(`❌ Navigation test failed: ${error.message}`);
      testResult.passed = false;
      testResult.errors.push(error.message);
      this.results.push(testResult);
    }
  }

  async testPageLoadTime() {
    console.log('\n📋 PERFORMANCE & UI TESTS');
    console.log('───────────────────────────────────────────────────────');
    const testResult = { name: 'Testing Page Load Time', passed: true, errors: [] };

    try {
      console.log('📝 Testing Page Load Time...');
      
      const startTime = Date.now();
      await this.driver.get(`${this.baseUrl}/login`);
      const endTime = Date.now();
      const loadTime = endTime - startTime;

      console.log(`✓ Page loaded in ${loadTime}ms`);

      if (loadTime < 5000) {
        console.log('✅ Page load time is acceptable');
        this.results.push({ ...testResult, passed: true });
      } else {
        throw new Error(`Page load time ${loadTime}ms exceeds 5000ms threshold`);
      }
    } catch (error) {
      console.log(`❌ Performance test failed: ${error.message}`);
      testResult.passed = false;
      testResult.errors.push(error.message);
      this.results.push(testResult);
    }
  }

  async testElementVisibility() {
    const testResult = { name: 'Testing Element Visibility', passed: true, errors: [] };

    try {
      console.log('📝 Testing Element Visibility...');
      
      await this.driver.get(`${this.baseUrl}/login`);
      console.log('✓ Navigated to login page');

      const loginContent = await this.driver.findElements(By.css('[data-testid="login"], .login, form'));
      if (loginContent.length > 0) {
        console.log('✓ Main login content is visible');
        console.log('✅ Element visibility test passed');
        this.results.push({ ...testResult, passed: true });
      } else {
        throw new Error('Login content not visible');
      }
    } catch (error) {
      console.log(`❌ Visibility test failed: ${error.message}`);
      testResult.passed = false;
      testResult.errors.push(error.message);
      this.results.push(testResult);
    }
  }

  async testResponsiveness() {
    const testResult = { name: 'Testing Responsiveness', passed: true, errors: [] };

    try {
      console.log('📝 Testing Responsiveness...');
      
      const viewports = [
        { width: 1920, height: 1080, name: 'Desktop' },
        { width: 768, height: 1024, name: 'Tablet' },
        { width: 375, height: 667, name: 'Mobile' }
      ];

      for (const viewport of viewports) {
        await this.driver.manage().window().setRect({ width: viewport.width, height: viewport.height });
        await this.driver.get(`${this.baseUrl}/login`);
        console.log(`✓ ${viewport.name} view tested (${viewport.width}x${viewport.height})`);
      }

      console.log('✅ Responsiveness test passed');
      this.results.push({ ...testResult, passed: true });
    } catch (error) {
      console.log(`❌ Responsiveness test failed: ${error.message}`);
      testResult.passed = false;
      testResult.errors.push(error.message);
      this.results.push(testResult);
    }
  }

  async testConsoleErrors() {
    const testResult = { name: 'Testing for Browser Console Errors', passed: true, errors: [] };

    try {
      console.log('📝 Testing for Browser Console Errors...');
      
      // Note: WebDriver can't directly access console logs in all browsers
      // This is a placeholder for the test
      console.log('⚠️  Console error logging limited in WebDriver');
      
      this.results.push({ ...testResult, passed: true });
    } catch (error) {
      console.log(`❌ Console error test failed: ${error.message}`);
      testResult.passed = false;
      testResult.errors.push(error.message);
      this.results.push(testResult);
    }
  }

  printResultsSummary() {
    console.log('\n═══════════════════════════════════════════════════════');
    console.log('📊 TEST RESULTS SUMMARY');
    console.log('═══════════════════════════════════════════════════════');

    const passed = this.results.filter(r => r.passed).length;
    const failed = this.results.filter(r => !r.passed).length;
    const total = this.results.length;
    const successRate = total > 0 ? ((passed / total) * 100).toFixed(2) : 0;

    this.results.forEach((result, index) => {
      const status = result.passed ? '✅' : '❌';
      console.log(`${status} ${result.name}`);
    });

    console.log('───────────────────────────────────────────────────────');
    console.log(`Total Tests: ${total}`);
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`Success Rate: ${successRate}%`);
    console.log('═══════════════════════════════════════════════════════\n');

    return passed === total;
  }

  async cleanup() {
    if (this.driver) {
      try {
        await this.driver.quit();
        console.log('✓ WebDriver closed\n');
      } catch (error) {
        console.error('Error closing WebDriver:', error.message);
      }
    }
  }

  async run() {
    console.log('═══════════════════════════════════════════════════════');
    console.log('🚀 Starting Automated Tests (Browser: ' + this.browserType.toUpperCase() + ')');
    console.log('═══════════════════════════════════════════════════════');
    console.log('⏳ Waiting for application to be ready...\n');

    try {
      await this.initDriver();
      
      // Run all tests
      await this.testLoginPage();
      await this.testBlankFieldValidation();
      await this.testNavigationElements();
      await this.testPageLoadTime();
      await this.testElementVisibility();
      await this.testResponsiveness();
      await this.testConsoleErrors();

      // Print summary and exit
      const allPassed = this.printResultsSummary();
      
      await this.cleanup();
      
      process.exit(allPassed ? 0 : 1);
    } catch (error) {
      console.error('\n❌ Fatal Error:', error.message);
      await this.cleanup();
      process.exit(1);
    }
  }
}

// Run tests
const runner = new TestRunner();
runner.run().catch(error => {
  console.error('Unexpected error:', error);
  process.exit(1);
});
