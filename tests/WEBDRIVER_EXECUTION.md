# Execute Selenium IDE Tests in WebDriver - Complete Guide

## 📋 Overview

Your `.side` files can be executed in **3 different ways**:

1. **Firefox IDE GUI** (Easiest - what you've seen)
2. **Selenium IDE CLI** (Command-line execution)
3. **Custom WebDriver Script** (Programmatic execution)

---

## 🎯 Method 1: Firefox IDE GUI (No Setup Required)

### Most Straightforward Approach

This is what you're already doing - using the visual Firefox extension.

**Steps:**
1. Click Selenium IDE icon
2. File → Open Project
3. Select `.side` file
4. Click ▶ Play
5. Watch tests execute

**Pros:**
- ✅ No setup required
- ✅ Visual feedback
- ✅ Easy to debug
- ✅ Great for manual testing

**Cons:**
- ❌ Requires opening Firefox
- ❌ Can't easily integrate with CI/CD

---

## 🚀 Method 2: Selenium IDE CLI (Command Line)

### Run Tests from Terminal

Install and Use Selenium IDE command-line runner.

### Installation

```bash
# Install Selenium IDE globally
npm install -g @seleniumhq/ide

# Or use npx (no installation needed)
npx @seleniumhq/ide --help
```

### Running Tests from CLI

```bash
# Run single test file
npx @seleniumhq/ide tests/selenium-ide/blank.side

# Run with specific browser
npx @seleniumhq/ide tests/selenium-ide/blank.side --browser firefox

# Run all .side files
npx @seleniumhq/ide tests/selenium-ide/*.side

# Generate HTML report
npx @seleniumhq/ide tests/selenium-ide/blank.side --output-format html
```

### Example Commands

```bash
# Quick validation
npx @seleniumhq/ide tests/selenium-ide/blank.side

# With Firefox headless
npx @seleniumhq/ide tests/selenium-ide/blank.side --headless

# Save results
npx @seleniumhq/ide tests/selenium-ide/blank.side > test-results.txt

# Run all test suites
npx @seleniumhq/ide tests/selenium-ide/blank.side
npx @seleniumhq/ide tests/selenium-ide/checkexamples.side
npx @seleniumhq/ide tests/selenium-ide/forms.side
npx @seleniumhq/ide tests/selenium-ide/navigation.side
npx @seleniumhq/ide tests/selenium-ide/responsive.side
npx @seleniumhq/ide tests/selenium-ide/ui-ux.side
```

### Add to package.json

```json
{
  "scripts": {
    "test:ide": "npx @seleniumhq/ide tests/selenium-ide/blank.side",
    "test:ide:all": "npx @seleniumhq/ide tests/selenium-ide/*.side",
    "test:ide:headless": "npx @seleniumhq/ide tests/selenium-ide/blank.side --headless",
    "test:ide:report": "npx @seleniumhq/ide tests/selenium-ide/*.side --output-format html > test-report.html"
  }
}
```

Then run:
```bash
npm run test:ide
npm run test:ide:all
npm run test:ide:headless
```

---

## 💻 Method 3: Custom WebDriver Script (Most Control)

### Run Tests Programmatically with Node.js

This gives you maximum control and can be integrated anywhere.

### Create WebDriver Test Runner

Create file: `tests/webdriver-runner.js`

```javascript
const { Builder } = require('selenium-webdriver');
const fs = require('fs');
const path = require('path');

/**
 * Execute a Selenium IDE .side file using WebDriver
 */
class SideTestRunner {
  constructor() {
    this.driver = null;
    this.baseUrl = 'http://localhost:5173';
    this.results = [];
    this.testData = null;
  }

  /**
   * Load and parse .side file
   */
  loadTestFile(filePath) {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    this.testData = JSON.parse(fileContent);
    return this.testData;
  }

  /**
   * Initialize WebDriver
   */
  async initDriver(browserType = 'firefox') {
    this.driver = await new Builder()
      .forBrowser(browserType)
      .build();
    
    await this.driver.manage().setTimeouts({ implicit: 10000 });
  }

  /**
   * Execute all tests in the loaded .side file
   */
  async runAllTests() {
    console.log('\n╔════════════════════════════════════════════╗');
    console.log(`║  Running: ${this.testData.name}`);
    console.log('╚════════════════════════════════════════════╝\n');

    if (!this.testData.tests || this.testData.tests.length === 0) {
      console.log('❌ No tests found in file');
      return;
    }

    for (const test of this.testData.tests) {
      await this.executeTest(test);
    }

    this.printResultsSummary();
  }

  /**
   * Execute a single test
   */
  async executeTest(test) {
    console.log(`\n📝 Running: ${test.name}`);
    console.log('─'.repeat(50));

    const testResult = {
      name: test.name,
      passed: true,
      errors: []
    };

    try {
      for (const command of test.commands) {
        await this.executeCommand(command, testResult);
      }
    } catch (error) {
      testResult.passed = false;
      testResult.errors.push(error.message);
      console.log(`❌ Test failed: ${error.message}`);
    }

    this.results.push(testResult);
    
    if (testResult.passed) {
      console.log(`✅ PASSED`);
    } else {
      console.log(`❌ FAILED`);
    }
  }

  /**
   * Execute a single command
   */
  async executeCommand(command, testResult) {
    const { command: cmd, target, value } = command;

    console.log(`   ${cmd} ${target}${value ? ' = ' + value : ''}`);

    try {
      switch (cmd) {
        case 'open':
          await this.driver.get(this.baseUrl + target);
          break;

        case 'click':
          const clickElem = await this.findElement(target);
          await clickElem.click();
          break;

        case 'type':
          const typeElem = await this.findElement(target);
          await typeElem.clear();
          await typeElem.sendKeys(value);
          break;

        case 'assertText':
          const textElem = await this.findElement(target);
          const text = await textElem.getText();
          if (!text.includes(value)) {
            throw new Error(`Expected text to contain "${value}", got "${text}"`);
          }
          break;

        case 'assertValue':
          const valueElem = await this.findElement(target);
          const val = await valueElem.getAttribute('value');
          if (val !== value) {
            throw new Error(`Expected value "${value}", got "${val}"`);
          }
          break;

        case 'pause':
          await new Promise(resolve => setTimeout(resolve, parseInt(target)));
          break;

        case 'goBack':
          await this.driver.navigate().back();
          break;

        case 'refresh':
          await this.driver.navigate().refresh();
          break;

        case 'waitForElementPresent':
          const timeout = value ? parseInt(value) : 10000;
          await this.waitForElement(target, timeout);
          break;

        case 'verifyElementPresent':
          const elem = await this.findElement(target);
          if (!elem) {
            throw new Error(`Element not found: ${target}`);
          }
          break;

        case 'executeScript':
          await this.driver.executeScript(target);
          break;

        default:
          console.log(`   ⚠️  Command not fully implemented: ${cmd}`);
      }
    } catch (error) {
      throw error;
    }
  }

  /**
   * Find element using various locator strategies
   */
  async findElement(locator) {
    const { By } = require('selenium-webdriver');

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
    const { until } = require('selenium-webdriver');
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      try {
        return await this.findElement(locator);
      } catch (e) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }

    throw new Error(`Element not found after ${timeout}ms: ${locator}`);
  }

  /**
   * Print test results summary
   */
  printResultsSummary() {
    const passed = this.results.filter(r => r.passed).length;
    const failed = this.results.filter(r => !r.passed).length;
    const total = this.results.length;
    const rate = ((passed / total) * 100).toFixed(1);

    console.log('\n╔════════════════════════════════════════════╗');
    console.log('║           TEST RESULTS SUMMARY              ║');
    console.log('╠════════════════════════════════════════════╣');

    this.results.forEach(result => {
      const icon = result.passed ? '✅' : '❌';
      console.log(`║ ${icon} ${result.name.padEnd(40)} ║`);
    });

    console.log('╠════════════════════════════════════════════╣');
    console.log(`║ Total: ${total} | ✅ Passed: ${passed} | ❌ Failed: ${failed}     ║`);
    console.log(`║ Success Rate: ${rate}%                          ║`);
    console.log('╚════════════════════════════════════════════╝\n');
  }

  /**
   * Cleanup - close driver
   */
  async cleanup() {
    if (this.driver) {
      await this.driver.quit();
    }
  }
}

/**
 * Main execution
 */
async function runTests(testFile, browser = 'firefox') {
  const runner = new SideTestRunner();

  try {
    // Load test file
    const testPath = path.join(__dirname, testFile);
    console.log(`Loading test file: ${testPath}`);
    runner.loadTestFile(testPath);

    // Initialize WebDriver
    await runner.initDriver(browser);
    console.log(`✓ WebDriver initialized (${browser})`);

    // Run all tests
    await runner.runAllTests();

  } catch (error) {
    console.error('❌ Fatal error:', error.message);
  } finally {
    await runner.cleanup();
  }
}

// Run from command line
const testFile = process.argv[2] || 'selenium-ide/blank.side';
const browser = process.argv[3] || 'firefox';

runTests(testFile, browser).catch(err => {
  console.error('Error:', err);
  process.exit(1);
});

module.exports = { SideTestRunner };
```

### Usage

```bash
# Run single test file
node tests/webdriver-runner.js selenium-ide/blank.side firefox

# Run with Chrome
node tests/webdriver-runner.js selenium-ide/blank.side chrome

# Run from shell script
bash run-all-tests.sh
```

### Create Shell Script: `run-all-tests.sh`

```bash
#!/bin/bash

echo "🚀 Running All Selenium IDE Tests with WebDriver"
echo "================================================"

TESTS=(
  "selenium-ide/blank.side"
  "selenium-ide/checkexamples.side"
  "selenium-ide/forms.side"
  "selenium-ide/navigation.side"
  "selenium-ide/responsive.side"
  "selenium-ide/ui-ux.side"
)

BROWSER="${1:-firefox}"
PASSED=0
FAILED=0

for TEST in "${TESTS[@]}"; do
  echo ""
  echo "Running: $TEST"
  node tests/webdriver-runner.js "$TEST" "$BROWSER"
  if [ $? -eq 0 ]; then
    ((PASSED++))
  else
    ((FAILED++))
  fi
done

echo ""
echo "================================================"
echo "📊 Final Summary: $PASSED passed, $FAILED failed"
echo "================================================"
```

Make executable and run:
```bash
chmod +x run-all-tests.sh
./run-all-tests.sh firefox
./run-all-tests.sh chrome
```

---

## 📦 Method 4: Export to Code & Run

### Convert .side to JavaScript/Python

**In Firefox Selenium IDE:**

1. Open your `.side` file
2. Right-click on test
3. Select **Export** (if available)
4. Choose target language (JavaScript, Python, etc.)
5. Copy exported code
6. Create WebDriver script with exported code

**Example exported JavaScript:**

```javascript
const { Builder, By, until } = require('selenium-webdriver');

describe('Login Test', function() {
  let driver;

  before(async function() {
    driver = new Builder()
      .forBrowser('firefox')
      .build();
  });

  after(async function() {
    await driver.quit();
  });

  it('should login successfully', async function() {
    await driver.get('http://localhost:5173/login');
    await driver.findElement(By.id('email')).sendKeys('admin@fyp.com');
    await driver.findElement(By.id('password')).sendKeys('password123');
    await driver.findElement(By.css('button[type="submit"]')).click();
    
    // Wait for redirect
    await driver.wait(until.urlContains('dashboard'), 5000);
  });
});
```

Then run with:
```bash
npm test
```

---

## 🔄 Method 5: GitHub Actions CI/CD Integration

### Automated Test Execution in Pipeline

Create: `.github/workflows/selenium-tests.yml`

```yaml
name: Selenium IDE Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd frontend
          npm install
      
      - name: Install Firefox
        run: |
          sudo apt-get update
          sudo apt-get install -y firefox-geckodriver
      
      - name: Start app
        run: |
          cd frontend
          npm run dev &
          sleep 3
      
      - name: Run Selenium IDE tests
        run: |
          cd frontend
          npx @seleniumhq/ide tests/selenium-ide/blank.side
          npx @seleniumhq/ide tests/selenium-ide/forms.side
          npx @seleniumhq/ide tests/selenium-ide/navigation.side
      
      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v2
        with:
          name: test-results
          path: test-results/
```

---

## 🎯 Quick Comparison

| Method | Setup | Ease | Speed | CI/CD | Control |
|--------|-------|------|-------|-------|---------|
| **Firefox IDE GUI** | ✅ None | ⭐⭐⭐ | ⭐ | ❌ | ⭐ |
| **Selenium IDE CLI** | ⭐ Easy | ⭐⭐ | ⭐⭐ | ✅ | ⭐⭐ |
| **Custom WebDriver** | ⭐⭐ Medium | ⭐ | ⭐⭐⭐ | ✅ | ⭐⭐⭐ |
| **Code Export** | ⭐⭐ Medium | ⭐⭐ | ⭐⭐⭐ | ✅ | ⭐⭐⭐ |
| **GitHub Actions** | ⭐⭐ Medium | ⭐⭐ | ⭐⭐⭐ | ✅ | ⭐⭐⭐ |

---

## 👉 My Recommendation

**For Development**: Use **Firefox IDE GUI** (Method 1)
- Visual, easy to debug
- Quick feedback

**For Testing Locally**: Use **Selenium IDE CLI** (Method 2)
- Simple command-line
- No code required

**For CI/CD Pipeline**: Use **Custom WebDriver** (Method 3)
- Maximum control
- Easy to integrate
- Best automation

---

## 🚀 Getting Started Now

### Option A: Simplest - Use CLI
```bash
npm install -g @seleniumhq/ide

# Run single test
npx @seleniumhq/ide tests/selenium-ide/blank.side

# Run all tests
npx @seleniumhq/ide tests/selenium-ide/*.side
```

### Option B: Recommended - Create Custom Runner
1. Create `tests/webdriver-runner.js` (code above)
2. Install dependencies: `npm install selenium-webdriver`
3. Run: `node tests/webdriver-runner.js selenium-ide/blank.side`

### Option C: Full Automation - GitHub Actions
1. Copy `.github/workflows/selenium-tests.yml` above
2. Push to GitHub
3. Tests run automatically on each push

---

## 🔧 Next Steps

1. **Choose your method** based on needs
2. **Install required tools** (if needed)
3. **Run first test** to verify setup
4. **Integrate into workflow** (development/CI)
5. **Monitor and maintain** test suite

---

**Questions?** See the detailed guides for each method!
