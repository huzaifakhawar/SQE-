# 🎯 Execute Selenium IDE Tests - Complete Guide

## 📋 Overview

Your `.side` test files can be executed in **5 different ways** using WebDriver:

1. **Firefox IDE GUI** (Visual)
2. **npm Scripts** (Easiest)
3. **Bash Shell Script** (Automated)
4. **Node Direct Command** (Flexible)
5. **GitHub Actions** (CI/CD)

---

## ✅ Quick Start (Choose One)

### Fastest Way (30 seconds)

```bash
# Terminal 1: Start your app
npm run dev

# Terminal 2: Run all tests with one command
npm run test:webdriver:all
```

---

## 🎮 Method 1: Using npm Scripts

### Simplest & Recommended ⭐⭐⭐

Scripts are already configured in `package.json`.

### Run Individual Test Suites

```bash
# Form Validation (4 tests) - 2 min
npm run test:webdriver:blank

# User Authentication (8 tests) - 4 min
npm run test:webdriver:examples

# Form Interactions (7 tests) - 3 min
npm run test:webdriver:forms

# Page Navigation (9 tests) - 4 min
npm run test:webdriver:nav

# Responsive Design (10 tests) - 5 min
npm run test:webdriver:responsive

# Visual Design (11 tests) - 5 min
npm run test:webdriver:ui

# ALL TESTS (49 tests) - 20 min
npm run test:webdriver:all
```

### Run with Chrome

```bash
npm run test:webdriver:chrome
```

### Usage Example

```bash
$ npm run test:webdriver:blank

> frontend@0.0.0 test:webdriver:blank
> node tests/webdriver-runner.js selenium-ide/blank.side firefox

⚙️  Initializing WebDriver (firefox)...
✓ WebDriver initialized successfully

════════════════════════════════════════════════════════════════
  SELENIUM IDE TEST EXECUTION
════════════════════════════════════════════════════════════════
  Project: Blank Field Validation Tests
  Browser: firefox
  Time: 3/26/2026, 10:15:30 AM

📋 Found 4 test(s)

─────────────────────────────────────────────────────────────
📝 Test 1/4: Test Login with Blank Email
─────────────────────────────────────────────────────────────
   ✓ open                 /login
   ✓ waitForElementPresent id=password
   ✓ click                 css=button[type='submit']
   ✓ assertText           css=.ant-form-item-explain-error contains "required"
✅ PASSED (4 commands, 2134ms)

─────────────────────────────────────────────────────────────
📝 Test 2/4: Test Login with Blank Password
─────────────────────────────────────────────────────────────
   ✓ open                 /login
   ✓ waitForElementPresent id=email
   ✓ type                 id=email = "test@example.com"
   ✓ click                 css=button[type='submit']
✅ PASSED (4 commands, 1987ms)

... (more tests)

════════════════════════════════════════════════════════════════
  TEST RESULTS SUMMARY
════════════════════════════════════════════════════════════════
    1. ✅ Test Login with Blank Email         PASS
    2. ✅ Test Login with Blank Password      PASS
    3. ✅ Both Fields Blank Testing           PASS
    4. ✅ Invalid Email Format Testing        PASS
════════════════════════════════════════════════════════════════
  Total Tests: 4
  ✅ Passed: 4 | ❌ Failed: 0
  Success Rate: 100%
  Duration: 8102ms
════════════════════════════════════════════════════════════════
```

---

## 🔧 Method 2: Using Bash Shell Script

### All-in-One Test Runner

```bash
# Run all tests with Firefox (default)
bash tests/run-tests.sh

# Run with specific browser
bash tests/run-tests.sh chrome

# Run specific test suite
bash tests/run-tests.sh firefox blank
bash tests/run-tests.sh firefox examples
bash tests/run-tests.sh firefox forms
bash tests/run-tests.sh firefox nav
bash tests/run-tests.sh firefox responsive
bash tests/run-tests.sh firefox ui
```

### Example Output

```
═══════════════════════════════════════════════════════
  SELENIUM IDE WEBDRIVER TEST EXECUTION
═══════════════════════════════════════════════════════

Browser: FIREFOX
Test Directory: /path/to/tests/selenium-ide
Start Time: 2026-03-26 10:15:30

Found 6 test file(s)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Running: blank
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

... (test output)

✓ WebDriver closed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Running: checkexamples
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

... (more tests)

═══════════════════════════════════════════════════════
  FINAL SUMMARY
═══════════════════════════════════════════════════════

  ✓ blank                                PASSED (8102ms)
  ✓ checkexamples                        PASSED (15342ms)
  ✓ forms                                PASSED (10234ms)
  ✓ navigation                           PASSED (11524ms)
  ✓ responsive                           PASSED (13421ms)
  ✓ ui-ux                                PASSED (12345ms)

─────────────────────────────────────────────────────
Total Files: 6
✓ Passed: 6
✗ Failed: 0
Success Rate: 100%
Total Duration: 70968ms (71.0s)
─────────────────────────────────────────────────────

✓ ALL TESTS PASSED

End Time: 2026-03-26 10:27:41
```

---

## 💻 Method 3: Direct Node Command

### Full Control

```bash
# Run specific .side file
node tests/webdriver-runner.js selenium-ide/blank.side firefox
node tests/webdriver-runner.js selenium-ide/checkexamples.side chrome
node tests/webdriver-runner.js selenium-ide/forms.side firefox

# Custom syntax
node tests/webdriver-runner.js <test-file> <browser>

# With relative path
node tests/webdriver-runner.js selenium-ide/navigation.side firefox
```

---

## 🌐 Method 4: Using Selenium IDE CLI

### Command-Line Interface

```bash
# Install globally (optional)
npm install -g @seleniumhq/ide

# Run tests
npx @seleniumhq/ide tests/selenium-ide/blank.side
npx @seleniumhq/ide tests/selenium-ide/*.side --headless

# Generate HTML report
npx @seleniumhq/ide tests/selenium-ide/blank.side --output-format html > report.html

# Run with options
npx @seleniumhq/ide tests/selenium-ide/blank.side --headless --exit-code 0|1
```

---

## 🔄 Method 5: GitHub Actions CI/CD

### Automated Testing in Pipeline

Create `.github/workflows/test.yml`:

```yaml
name: Selenium Tests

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
        run: sudo apt-get install -y firefox-geckodriver
      
      - name: Start app
        run: |
          cd frontend
          npm run dev &
          sleep 3
      
      - name: Run tests
        run: |
          cd frontend
          bash tests/run-tests.sh
      
      - name: Upload results
        if: always()
        uses: actions/upload-artifact@v2
        with:
          name: test-results
          path: tests/screenshots/
```

---

## 🎯 Recommended Test Schedules

### Before Code Commit
```bash
npm run test:webdriver:blank      # Quick validation (2 min)
```

### Before Code Review
```bash
npm run test:webdriver:forms      # Form testing (3 min)
npm run test:webdriver:nav        # Navigation (4 min)
```

### Before Release
```bash
npm run test:webdriver:all        # Full suite (20 min)
```

### Nightly (Scheduled)
```bash
bash tests/run-tests.sh firefox   # With full reporting
```

---

## 📊 Test Execution Comparison

| Method | Setup | Speed | Output | CI/CD | Recommendation |
|--------|-------|-------|--------|-------|-----------------|
| **npm scripts** | ⭐ Easiest | ⭐⭐ | Beautiful | ✅ | **Use this** |
| **Bash script** | ⭐⭐ Easy | ⭐⭐ | Detailed | ✅ | Batch runs |
| **Node direct** | ⭐⭐ Easy | ⭐⭐⭐ | Plain | ✅ | Custom needs |
| **Selenium CLI** | ⭐⭐⭐ Medium | ⭐⭐⭐ | HTML | ✅ | Reporting |
| **Firefox IDE** | ✅ None | ⭐ | Visual | ❌ | Development |

---

## 🎓 Examples by Use Case

### I have 2 minutes
```bash
npm run test:webdriver:blank
```

### I have 5 minutes
```bash
npm run test:webdriver:blank
npm run test:webdriver:forms
```

### I have 15 minutes
```bash
npm run test:webdriver:all
```

### I'm testing mobile
```bash
npm run test:webdriver:responsive
```

### I'm testing authentication
```bash
npm run test:webdriver:examples
```

### I need detailed reporting
```bash
bash tests/run-tests.sh firefox 2>&1 | tee test-report.txt
```

### I'm in CI/CD pipeline
```bash
npm run test:webdriver:all  # In GitHub Actions, GitLab CI, etc.
```

---

## ⚙️ Configuration

### Change Base URL

Edit `tests/webdriver-runner.js`, line 12:

```javascript
this.baseUrl = 'http://localhost:5173';  // Change this
```

### Change Default Browser

Edit `package.json` scripts:

```json
"test:webdriver:blank": "node tests/webdriver-runner.js selenium-ide/blank.side chrome"  // chrome instead of firefox
```

### Adjust Timeouts

Edit `tests/webdriver-runner.js`, line 46:

```javascript
await this.driver.manage().setTimeouts({ implicit: 10000 });  // Change 10000 to desired ms
```

---

## 🐛 Troubleshooting

### Problem: "Port 5173 already in use"
```bash
# Kill existing process
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

### Problem: "Element not found"
```bash
# Check that app is running
npm run dev

# In another terminal, run test
npm run test:webdriver:blank

# Use Firefox DevTools (F12) to find correct selectors
```

### Problem: "WebDriver not found"
```bash
# Reinstall selenium drivers
npm install selenium-webdriver geckodriver chromedriver --save-dev
```

### Problem: "Tests timeout"
```bash
# Try with longer timeout
# Edit webdriver-runner.js, increase implicit timeout value
```

---

## ✅ Verification Checklist

- [ ] App starts: `npm run dev`
- [ ] App accessible: http://localhost:5173
- [ ] Tests exist: `ls tests/selenium-ide/*.side`
- [ ] WebDriver available: `node tests/webdriver-runner.js --help`
- [ ] First test runs: `npm run test:webdriver:blank`
- [ ] Tests pass: ✅ All showing green

---

## 📈 Performance Tips

### Speed Up Tests
```bash
# Run headless (no browser GUI)
npx @seleniumhq/ide tests/selenium-ide/blank.side --headless

# Use Chrome (often faster than Firefox)
node tests/webdriver-runner.js selenium-ide/blank.side chrome
```

### Run Tests in Parallel
```bash
# Not supported in standard setup, but can parallelize with parallel npm
npm install -g npm-run-all

npx npm-run-all --parallel test:webdriver:blank test:webdriver:forms
```

### Monitor Test Execution
```bash
# Use tail to watch output in real-time
npm run test:webdriver:all | tail -f
```

---

## 🔗 Integration Examples

### Pre-commit Hook
Create `.husky/pre-commit`:
```bash
#!/bin/sh
npm run test:webdriver:blank
```

### NPM Watch Mode
```bash
# Run tests whenever files change
npm install --save-dev onchange

onchange 'src/**' -- npm run test:webdriver:blank
```

### Docker Testing
```dockerfile
FROM node:18

WORKDIR /app
COPY . .

RUN npm install
RUN apt-get update && apt-get install -y firefox-geckodriver

CMD ["bash", "tests/run-tests.sh"]
```

---

## 🎉 You Now Have

✅ **5 ways** to run tests using WebDriver  
✅ **49 automated tests** covering all features  
✅ **Beautiful test reports** with pass/fail details  
✅ **CI/CD integration** ready  
✅ **Multiple browsers** supported (Firefox, Chrome)  
✅ **Command-line tools** for automation  

---

## 🚀 Get Started Now

### Option 1: Fastest (30 sec)
```bash
npm run dev &
sleep 2
npm run test:webdriver:blank
```

### Option 2: Comprehensive (25 min)
```bash
npm run dev &
sleep 2
npm run test:webdriver:all
```

### Option 3: Using Bash
```bash
npm run dev &
sleep 2
bash tests/run-tests.sh
```

---

## 📞 Need Help?

- **Basic setup**: See WEBDRIVER_QUICKSTART.md
- **Detailed methods**: See WEBDRIVER_EXECUTION.md
- **Selenium IDE**: See tests/selenium-ide/README.md
- **Specific issues**: Check Troubleshooting section above

---

**Ready? Start with:**
```bash
npm run dev
npm run test:webdriver:blank
```

**Watch your tests execute automatically!** 🚀

