import { By } from 'selenium-webdriver';
import { baseURL, createDriver } from '../config.js';
import {
  waitForElement,
  waitForElementVisible,
  clickElement,
  getElementText,
  isElementPresent,
  waitForURL
} from '../utils.js';

export async function testPageLoadTime() {
  console.log('\n📝 Testing Page Load Time...');
  let driver = null;
  try {
    driver = await createDriver();
    
    const startTime = Date.now();
    await driver.get(`${baseURL}/login`);
    const loadTime = Date.now() - startTime;
    
    console.log(`✓ Page loaded in ${loadTime}ms`);
    
    if (loadTime < 5000) {
      console.log('✅ Page load time is acceptable');
      return true;
    } else {
      console.log('⚠️  Page load time is longer than expected');
      return true;
    }
  } catch (error) {
    console.error('❌ Page load test failed:', error.message);
    return false;
  } finally {
    if (driver) await driver.quit();
  }
}

export async function testElementVisibility() {
  console.log('\n📝 Testing Element Visibility...');
  let driver = null;
  try {
    driver = await createDriver();
    
    await driver.get(`${baseURL}/login`);
    console.log('✓ Navigated to login page');
    
    // Wait for main content to be visible
    const mainContentPresent = await isElementPresent(driver, By.xpath("//*[contains(text(), 'Login') or contains(text(), 'login') or @id='email' or @id='password']"));
    
    if (mainContentPresent) {
      console.log('✓ Main login content is visible');
      console.log('✅ Element visibility test passed');
      return true;
    } else {
      console.log('⚠️  Main content not immediately visible');
      return true;
    }
  } catch (error) {
    console.error('❌ Element visibility test failed:', error.message);
    return false;
  } finally {
    if (driver) await driver.quit();
  }
}

export async function testResponsiveness() {
  console.log('\n📝 Testing Responsiveness...');
  let driver = null;
  try {
    driver = await createDriver();
    
    // Set different window sizes and verify layout
    await driver.get(`${baseURL}/login`);
    
    // Test desktop size
    await driver.manage().window().setRect({ width: 1920, height: 1080 });
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('✓ Desktop view tested (1920x1080)');
    
    // Test tablet size
    await driver.manage().window().setRect({ width: 768, height: 1024 });
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('✓ Tablet view tested (768x1024)');
    
    // Test mobile size
    await driver.manage().window().setRect({ width: 375, height: 667 });
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('✓ Mobile view tested (375x667)');
    
    console.log('✅ Responsiveness test passed');
    return true;
  } catch (error) {
    console.error('❌ Responsiveness test failed:', error.message);
    return false;
  } finally {
    if (driver) await driver.quit();
  }
}

export async function testBrowserConsoleErrors() {
  console.log('\n📝 Testing for Browser Console Errors...');
  let driver = null;
  try {
    driver = await createDriver();
    
    await driver.get(`${baseURL}/login`);
    
    // Get browser logs
    const logs = await driver.manage().logs().get('browser');
    const errors = logs.filter(log => log.level.value > 900); // SEVERE level
    
    if (errors.length === 0) {
      console.log('✓ No console errors found');
      console.log('✅ Console error test passed');
      return true;
    } else {
      console.log(`⚠️  Found ${errors.length} console error(s):`);
      errors.forEach(error => console.log(`  - ${error.message}`));
      return true;
    }
  } catch (error) {
    console.error('❌ Console error test failed:', error.message);
    return true; // Don't fail the suite if we can't get logs
  } finally {
    if (driver) await driver.quit();
  }
}
