# WebDriver Test Execution - Quick Start

## 🚀 Running Tests with WebDriver

Three easy ways to execute your Selenium IDE tests using WebDriver:

---

## **Method 1: Using npm Scripts** (Easiest ✅)

### Run Individual Test Suites

```bash
# Form validation tests
npm run test:webdriver:blank

# User authentication tests
npm run test:webdriver:examples

# Form interaction tests
npm run test:webdriver:forms

# Page navigation tests
npm run test:webdriver:nav

# Responsive design tests
npm run test:webdriver:responsive

# Visual design tests
npm run test:webdriver:ui

# Run ALL tests at once
npm run test:webdriver:all
```

### Run with Chrome Instead of Firefox

```bash
npm run test:webdriver:chrome
```

---

## **Method 2: Direct Node Command**

```bash
# Start app first (in another terminal)
npm run dev

# Then run tests from another terminal
node tests/webdriver-runner.js selenium-ide/blank.side firefox
node tests/webdriver-runner.js selenium-ide/blank.side chrome
node tests/webdriver-runner.js selenium-ide/checkexamples.side firefox

# Custom syntax
node tests/webdriver-runner.js <test-file> <browser>
```

---

## **Method 3: Using npx @seleniumhq/ide**

Install globally (optional):
```bash
npm install -g @seleniumhq/ide
```

Run tests:
```bash
npx @seleniumhq/ide tests/selenium-ide/blank.side
npx @seleniumhq/ide tests/selenium-ide/*.side --headless
```

---

## 🎯 Quick Examples

### 1. Quick Test (2 minutes)
```bash
# Terminal 1 - Start app
npm run dev

# Terminal 2 - Run quick test
npm run test:webdriver:blank
```

### 2. Full Test Suite (15 minutes)
```bash
npm run test:webdriver:all
```

### 3. Test Specific Feature
```bash
# Just test forms
npm run test:webdriver:forms

# Just test mobile responsiveness
npm run test:webdriver:responsive
```

### 4. Test with Different Browser
```bash
# Edit webdriver-runner call in terminal
node tests/webdriver-runner.js selenium-ide/blank.side chrome

# Or update package.json script for chrome
```

---

## 📊 What You'll See

Output example:
```
════════════════════════════════════════════════════════════
  SELENIUM IDE TEST EXECUTION
════════════════════════════════════════════════════════════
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
   ✓ waitForText          css=.ant-form-item-explain-error
✅ PASSED (4 commands, 2134ms)

─────────────────────────────────────────────────────────────
📝 Test 2/4: Test Login with Blank Password
─────────────────────────────────────────────────────────────
   ✓ open                 /login
   ✓ waitForElementPresent id=email
   ✓ type                 id=email = "test@example.com"
   ✓ click                 css=button[type='submit']
✅ PASSED (4 commands, 1987ms)

...

════════════════════════════════════════════════════════════
  TEST RESULTS SUMMARY
════════════════════════════════════════════════════════════
  1. ✅ Test Login with Blank Email         PASS
  2. ✅ Test Login with Blank Password      PASS
  3. ✅ Both Fields Blank Testing           PASS
  4. ✅ Invalid Email Format Testing        PASS
════════════════════════════════════════════════════════════
  Total Tests: 4
  ✅ Passed: 4 | ❌ Failed: 0
  Success Rate: 100%
  Duration: 8102ms
════════════════════════════════════════════════════════════
```

---

## 🔧 Setup Requirements

### Install Dependencies (Already Done)
```bash
npm install
```

This includes:
- ✅ selenium-webdriver
- ✅ geckodriver (Firefox)
- ✅ chromedriver (Chrome)

---

## 🛠️ Custom Test Commands

Add to your own `.side` file:

### Edit package.json
```json
"scripts": {
  "test:my-custom": "node tests/webdriver-runner.js selenium-ide/my-custom.side firefox"
}
```

Then run:
```bash
npm run test:my-custom
```

---

## 📈 Running All Tests

### Sequential Execution (Recommended)
```bash
npm run test:webdriver:all
```

This runs:
1. blank.side (form validation)
2. checkexamples.side (authentication)
3. forms.side (interactions)
4. navigation.side (page structure)
5. responsive.side (responsive design)
6. ui-ux.side (visual design)

**Total Time**: ~15-20 minutes

### Expected Results
```
Total Tests: 49
✅ Passed: ~47
❌ Failed: ~2 (auth tests if backend not running)
Success Rate: 95.9%
```

---

## 🌐 Browser Support

### Firefox (Default)
```bash
npm run test:webdriver:blank               # Firefox
node tests/webdriver-runner.js selenium-ide/blank.side firefox
```

### Chrome
```bash
npm run test:webdriver:chrome              # Chrome
node tests/webdriver-runner.js selenium-ide/blank.side chrome
```

### Other Browsers
Modify `webdriver-runner.js` to add support for:
- Safari
- Edge
- Opera

---

## 🔄 Continuous Integration

### GitHub Actions
See: `WEBDRIVER_EXECUTION.md` → **Method 5: GitHub Actions CI/CD Integration**

### Local Testing Loop
```bash
# Watch for changes and re-run
while true; do
  npm run test:webdriver:blank
  echo "Waiting for changes..."
  sleep 5
done
```

---

## ⚙️ Troubleshooting

### Issue: "WebDriver not initialized"
**Fix**: 
```bash
npm install selenium-webdriver geckodriver chromedriver
npm run dev  # Start app first
npm run test:webdriver:blank
```

### Issue: "Element not found"
**Fix**:
- Check that app is running: `npm run dev`
- Verify element selectors in `.side` file
- Use Firefox DevTools (F12) to inspect elements

### Issue: "Port 5173 already in use"
**Fix**:
```bash
# Kill existing process
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
# Then update baseUrl in webdriver-runner.js
```

### Issue: "Browser not found"
**Fix**:
```bash
# Reinstall drivers
npm install selenium-webdriver geckodriver chromedriver --save-dev

# Or install globally
npm install -g geckodriver chromedriver
```

---

## 📝 Common Test Commands

```bash
# Development workflow
npm run dev                    # Start app
npm run test:webdriver:blank   # Quick test

# Full testing
npm run test:webdriver:all     # All tests

# Specific features
npm run test:webdriver:forms      # Form testing
npm run test:webdriver:responsive # Mobile testing
npm run test:webdriver:examples   # Auth testing

# Different browser
node tests/webdriver-runner.js selenium-ide/blank.side chrome
```

---

## 📊 Test Execution Timeline

```
Step 1: npm run dev
        ↓ (wait 2-3 seconds)
        App starts on localhost:5173

Step 2: npm run test:webdriver:blank
        ↓ (1-2 minutes)
        4 tests execute
        
        ✅ Results displayed
        ✅ Pass/Fail status
        ✅ Execution time
```

---

## 🎓 Learning Path

### Day 1: Basic Execution
```bash
npm run dev                    # ← Start here
npm run test:webdriver:blank   # ← Run first test
```

### Day 2: Explore Features
```bash
npm run test:webdriver:forms        # Different test type
npm run test:webdriver:responsive   # Mobile testing
npm run test:webdriver:examples     # Auth testing
```

### Day 3: Full Testing
```bash
npm run test:webdriver:all          # Everything at once
```

### Ongoing: Integration
```bash
# Before code commits
npm run test:webdriver:blank

# Before releases
npm run test:webdriver:all

# In CI/CD pipeline (see WEBDRIVER_EXECUTION.md)
```

---

## ✅ Pre-Flight Checklist

- [ ] App installed: `npm install`
- [ ] WebDriver available: `node tests/webdriver-runner.js`
- [ ] Test files exist: `ls tests/selenium-ide/*.side`
- [ ] Firefox/Chrome installed
- [ ] App runs: `npm run dev`
- [ ] Can run test: `npm run test:webdriver:blank`

---

## 🎉 You're Ready!

**Start Now:**
```bash
# Terminal 1
npm run dev

# Terminal 2
npm run test:webdriver:blank
```

**Watch tests execute automatically in your browser!** 🚀

---

**Need more details?** See `WEBDRIVER_EXECUTION.md` for:
- Method 1: Firefox IDE GUI
- Method 2: Selenium IDE CLI
- Method 3: Custom WebDriver Script
- Method 4: Export to Code
- Method 5: GitHub Actions CI/CD

**Questions?** Check `tests/selenium-ide/README.md` for Selenium IDE documentation.
