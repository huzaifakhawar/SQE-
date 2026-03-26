#!/usr/bin/env node

/**
 * Selenium IDE .side File WebDriver Test Runner
 * Executes .side test files using Selenium WebDriver
 * 
 * Usage:
 *   node webdriver-runner.js <test-file.side> [browser]
 *   node webdriver-runner.js selenium-ide/blank.side firefox
 *   node webdriver-runner.js selenium-ide/blank.side chrome
 */

import { Builder, By, until } from 'selenium-webdriver';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class SideTestRunner {
  constructor(browserType = 'firefox') {
    this.driver = null;
    this.browserType = browserType;
    this.baseUrl = 'http://localhost:5173';
    this.results = [];
    this.testData = null;
    this.currentTest = null;
  }

  /**
   * Load and parse .side file
   */
  loadTestFile(filePath) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`Test file not found: ${filePath}`);
    }

    const fileContent = fs.readFileSync(filePath, 'utf8');
    this.testData = JSON.parse(fileContent);

    if (!this.testData.tests) {
      this.testData.tests = [];
    }

    return this.testData;
  }

  /**
   * Initialize WebDriver
   */
  async initDriver() {
    console.log(`\n⚙️  Initializing WebDriver (${this.browserType})...`);

    try {
      const builder = new Builder().forBrowser(this.browserType);
      this.driver = await builder.build();
      await this.driver.manage().setTimeouts({ implicit: 10000 });

      console.log('✓ WebDriver initialized successfully\n');
    } catch (error) {
      throw new Error(`Failed to initialize WebDriver: ${error.message}`);
    }
  }

  /**
   * Execute all tests in the loaded .side file
   */
  async runAllTests() {
    const timestamp = new Date().toLocaleString();
    console.log('╔' + '═'.repeat(62) + '╗');
    console.log('║  ' + `SELENIUM IDE TEST EXECUTION`.padEnd(60) + '║');
    console.log('╠' + '═'.repeat(62) + '╣');
    console.log('║  ' + `Project: ${this.testData.name}`.padEnd(60) + '║');
    console.log('║  ' + `Browser: ${this.browserType}`.padEnd(60) + '║');
    console.log('║  ' + `Time: ${timestamp}`.padEnd(60) + '║');
    console.log('╚' + '═'.repeat(62) + '╝');

    if (!this.testData.tests || this.testData.tests.length === 0) {
      console.log('\n❌ No tests found in file\n');
      return;
    }

    console.log(`\n📋 Found ${this.testData.tests.length} test(s)\n`);

    for (let i = 0; i < this.testData.tests.length; i++) {
      const test = this.testData.tests[i];
      await this.executeTest(test, i + 1);
    }

    this.printResultsSummary();
  }

  /**
   * Execute a single test
   */
  async executeTest(test, testNumber) {
    this.currentTest = test;
    console.log(`\n${'─'.repeat(65)}`);
    console.log(`📝 Test ${testNumber}/${this.testData.tests.length}: ${test.name}`);
    console.log(`${'─'.repeat(65)}`);

    const testResult = {
      name: test.name,
      passed: true,
      errors: [],
      commands: 0,
      duration: 0
    };

    const startTime = Date.now();

    try {
      if (!test.commands || test.commands.length === 0) {
        console.log('⚠️  No commands in test');
        testResult.passed = false;
        testResult.errors.push('Test has no commands');
      } else {
        for (const command of test.commands) {
          testResult.commands++;
          await this.executeCommand(command, testResult);
        }
      }
    } catch (error) {
      testResult.passed = false;
      testResult.errors.push(error.message);
      console.log(`❌ ERROR: ${error.message}`);
    }

    testResult.duration = Date.now() - startTime;
    this.results.push(testResult);

    if (testResult.passed) {
      console.log(`✅ PASSED (${testResult.commands} commands, ${testResult.duration}ms)`);
    } else {
      console.log(`❌ FAILED`);
      testResult.errors.forEach(err => console.log(`   → ${err}`));
    }
  }

  /**
   * Execute a single command from the test
   */
  async executeCommand(command, testResult) {
    const { command: cmd, target, value } = command;

    // Skip if command is disabled
    if (command.skip === true) {
      console.log(`   ⏭️  ${cmd.padEnd(20)} (skipped)`);
      return;
    }

    try {
      switch (cmd) {
        case 'open':
          await this.driver.get(this.baseUrl + target);
          console.log(`   ✓ ${cmd.padEnd(20)} ${target}`);
          break;

        case 'click':
          const clickElem = await this.findElement(target);
          await clickElem.click();
          console.log(`   ✓ ${cmd.padEnd(20)} ${target}`);
          break;

        case 'type':
          const typeElem = await this.findElement(target);
          await typeElem.clear();
          await typeElem.sendKeys(value);
          console.log(`   ✓ ${cmd.padEnd(20)} ${target} = "${value}"`);
          break;

        case 'clear':
          const clearElem = await this.findElement(target);
          await clearElem.clear();
          console.log(`   ✓ ${cmd.padEnd(20)} ${target}`);
          break;

        case 'assertText':
          const textElem = await this.findElement(target);
          const text = await textElem.getText();
          const textMatch = text.includes(value) || text === value;
          if (!textMatch) {
            throw new Error(`Expected text to contain "${value}", got "${text}"`);
          }
          console.log(`   ✓ ${cmd.padEnd(20)} ${target} contains "${value}"`);
          break;

        case 'assertValue':
          const valueElem = await this.findElement(target);
          const val = await valueElem.getAttribute('value');
          if (val !== value) {
            throw new Error(`Expected value "${value}", got "${val}"`);
          }
          console.log(`   ✓ ${cmd.padEnd(20)} ${target} = "${value}"`);
          break;

        case 'verifyElementPresent':
        case 'assertElementPresent':
          const elem = await this.findElement(target);
          if (!elem) {
            throw new Error(`Element not found: ${target}`);
          }
          console.log(`   ✓ ${cmd.padEnd(20)} ${target}`);
          break;

        case 'pause':
          const pauseTime = parseInt(target) || 1000;
          await new Promise(resolve => setTimeout(resolve, pauseTime));
          console.log(`   ✓ ${cmd.padEnd(20)} ${pauseTime}ms`);
          break;

        case 'goBack':
          await this.driver.navigate().back();
          console.log(`   ✓ ${cmd.padEnd(20)} (browser back)`);
          break;

        case 'goForward':
          await this.driver.navigate().forward();
          console.log(`   ✓ ${cmd.padEnd(20)} (browser forward)`);
          break;

        case 'refresh':
          await this.driver.navigate().refresh();
          console.log(`   ✓ ${cmd.padEnd(20)} (page refresh)`);
          break;

        case 'waitForElementPresent':
        case 'waitForElement':
          const timeout = value ? parseInt(value) : 10000;
          await this.waitForElement(target, timeout);
          console.log(`   ✓ ${cmd.padEnd(20)} ${target} (${timeout}ms)`);
          break;

        case 'waitForText':
          const waitTimeout = value ? parseInt(value) : 10000;
          await this.waitForText(target, waitTimeout);
          console.log(`   ✓ ${cmd.padEnd(20)} ${target}`);
          break;

        case 'executeScript':
          const result = await this.driver.executeScript(target);
          console.log(`   ✓ ${cmd.padEnd(20)} (executed)`);
          break;

        case 'setWindowSize':
          const width = parseInt(target);
          const height = parseInt(value);
          await this.driver.manage().window().setRect({ width, height });
          console.log(`   ✓ ${cmd.padEnd(20)} ${width}x${height}`);
          break;

        case 'selectByLabel':
          const selectElem = await this.findElement(target);
          const options = await selectElem.findElements(By.tagName('option'));
          for (const option of options) {
            const text = await option.getText();
            if (text === value) {
              await option.click();
              break;
            }
          }
          console.log(`   ✓ ${cmd.padEnd(20)} ${target} → "${value}"`);
          break;

        case 'keys':
          const keysElem = await this.findElement(target);
          const keyMap = {
            'Tab': 'Tab',
            'Enter': 'Enter',
            'Escape': 'Escape',
            'Backspace': 'Backspace',
            'Delete': 'Delete'
          };
          const keyValue = keyMap[value] || value;
          await keysElem.sendKeys(keyValue);
          console.log(`   ✓ ${cmd.padEnd(20)} ${target} → ${value}`);
          break;

        case 'screenshot':
          const screenshot = await this.driver.takeScreenshot();
          const screenshotDir = path.join(__dirname, 'screenshots');
          if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
          }
          const filename = path.join(screenshotDir, `${target || 'screenshot'}_${Date.now()}.png`);
          fs.writeFileSync(filename, screenshot, 'base64');
          console.log(`   ✓ ${cmd.padEnd(20)} saved to ${path.basename(filename)}`);
          break;

        default:
          console.log(`   ⚠️  ${cmd.padEnd(20)} (not implemented)`);
      }
    } catch (error) {
      throw new Error(`Command "${cmd}" failed: ${error.message}`);
    }
  }

  /**
   * Find element using various locator strategies
   */
  async findElement(locator) {
    if (!locator) {
      throw new Error('Locator is required');
    }

    if (locator.startsWith('id=')) {
      return await this.driver.findElement(By.id(locator.substring(3)));
    } else if (locator.startsWith('css=')) {
      return await this.driver.findElement(By.css(locator.substring(4)));
    } else if (locator.startsWith('xpath=')) {
      return await this.driver.findElement(By.xpath(locator.substring(6)));
    } else if (locator.startsWith('name=')) {
      return await this.driver.findElement(By.name(locator.substring(5)));
    } else {
      throw new Error(`Unknown locator strategy: ${locator}`);
    }
  }

  /**
   * Wait for element with timeout
   */
  async waitForElement(locator, timeout = 10000) {
    const startTime = Date.now();
    let lastError;

    while (Date.now() - startTime < timeout) {
      try {
        return await this.findElement(locator);
      } catch (e) {
        lastError = e;
        await new Promise(resolve => setTimeout(resolve, 250));
      }
    }

    throw new Error(`Element not found after ${timeout}ms: ${locator}`);
  }

  /**
   * Wait for text content in element
   */
  async waitForText(locator, timeout = 10000) {
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      try {
        const element = await this.findElement(locator);
        const text = await element.getText();
        if (text && text.length > 0) {
          return text;
        }
      } catch (e) {
        // Continue waiting
      }
      await new Promise(resolve => setTimeout(resolve, 250));
    }

    throw new Error(`Text not found in element after ${timeout}ms: ${locator}`);
  }

  /**
   * Print detailed test results summary
   */
  printResultsSummary() {
    const passed = this.results.filter(r => r.passed).length;
    const failed = this.results.filter(r => !r.passed).length;
    const total = this.results.length;
    const rate = total > 0 ? ((passed / total) * 100).toFixed(1) : '0.0';
    const totalDuration = this.results.reduce((sum, r) => sum + r.duration, 0);

    console.log('\n╔' + '═'.repeat(62) + '╗');
    console.log('║  ' + 'TEST RESULTS SUMMARY'.padEnd(60) + '║');
    console.log('╠' + '═'.repeat(62) + '╣');

    this.results.forEach((result, i) => {
      const icon = result.passed ? '✅' : '❌';
      const status = result.passed ? 'PASS' : 'FAIL';
      const line = `${(i + 1).toString().padStart(2)}. ${icon} ${result.name.substring(0, 48).padEnd(48)} ${status}`;
      console.log('║ ' + line.padEnd(60) + '║');
    });

    console.log('╠' + '═'.repeat(62) + '╣');
    console.log('║  ' + `Total Tests: ${total}`.padEnd(60) + '║');
    console.log('║  ' + `✅ Passed: ${passed} | ❌ Failed: ${failed}`.padEnd(60) + '║');
    console.log('║  ' + `Success Rate: ${rate}%`.padEnd(60) + '║');
    console.log('║  ' + `Duration: ${totalDuration}ms`.padEnd(60) + '║');
    console.log('╚' + '═'.repeat(62) + '╝\n');

    return failed === 0;
  }

  /**
   * Cleanup - close driver
   */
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
}

/**
 * Main execution
 */
async function main() {
  let testFile = process.argv[2];
  let browserType = process.argv[3] || 'firefox';

  if (!testFile) {
    console.log('\n❌ Usage: node webdriver-runner.js <test-file.side> [browser]');
    console.log('\n   Examples:');
    console.log('   node webdriver-runner.js selenium-ide/blank.side firefox');
    console.log('   node webdriver-runner.js selenium-ide/blank.side chrome');
    console.log('   node webdriver-runner.js selenium-ide/forms.side\n');
    process.exit(1);
  }

  // Resolve file path
  if (!path.isAbsolute(testFile)) {
    testFile = path.join(__dirname, testFile);
  }

  const runner = new SideTestRunner(browserType);

  try {
    // Load test file
    console.log(`📂 Loading test file: ${testFile}`);
    runner.loadTestFile(testFile);

    // Initialize WebDriver
    await runner.initDriver();

    // Run all tests
    await runner.runAllTests();

    // Success or failure exit code
    const success = runner.results.every(r => r.passed);
    process.exit(success ? 0 : 1);

  } catch (error) {
    console.error('\n❌ Fatal Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    await runner.cleanup();
  }
}

main().catch(error => {
  console.error('Unexpected error:', error);
  process.exit(1);
});

export { SideTestRunner };
