# Quick Test Setup Guide

## Running the Tests

The `runner.js` file has been created and is now ready to use. Here's how to run tests:

### **Option 1: Run WebDriver Tests (Recommended)**

```bash
# Terminal 1: Start the frontend application
cd frontend
npm run dev

# Terminal 2: Run tests
cd frontend
npm test                    # Default (Firefox)
npm run test:firefox        # Explicit Firefox
npm run test:chrome         # Chrome browser
TEST_BROWSER=chrome npm test # Alternative Chrome command
```

### **Option 2: Run Specific Test Suites**

```bash
# Form validation tests
npm run test:webdriver:blank

# Authentication tests  
npm run test:webdriver:examples

# All tests
npm run test:webdriver:all
```

### **Option 3: Run All Tests in Sequence**

```bash
# Run complete test suite
npm run test:webdriver:all
```

---

## Test Files Available

Located in `/frontend/tests/`:

- **runner.js** - Main test runner (newly created)
- **webdriver-runner.js** - WebDriver test executor for .side files
- **selenium-ide/** - Selenium IDE test files
  - blank.side (4 tests - form validation)
  - checkexamples.side (8 tests - authentication)
  - forms.side (7 tests - form interactions)
  - navigation.side (9 tests - page navigation)
  - responsive.side (10 tests - responsive design)
  - ui-ux.side (11 tests - UI/UX)

---

## What Each Command Does

| Command | What It Does | Test Count |
|---------|-------------|-----------|
| `npm test` | Runs general tests with runner.js | 7 tests |
| `npm run test:firefox` | Runs with Firefox browser | 7 tests |
| `npm run test:chrome` | Runs with Chrome browser | 7 tests |
| `npm run test:webdriver:blank` | Form validation only | 4 tests |
| `npm run test:webdriver:examples` | Auth tests only | 8 tests |
| `npm run test:webdriver:all` | Complete test suite | 49 tests |

---

## Prerequisites

✅ **Required before running tests:**

1. **Application Must Be Running**
   ```bash
   # In separate terminal
   cd frontend
   npm run dev
   ```

2. **Firefox or Chrome Browser**
   - Installed on system
   - Visible to WebDriver

3. **Node.js 18.20.8+**
   ```bash
   node --version
   ```

4. **Dependencies Installed**
   ```bash
   cd frontend
   npm install
   ```

---

## Expected Output

When tests run successfully, you should see:

```
═══════════════════════════════════════════════════════
🚀 Starting Automated Tests (Browser: FIREFOX)
═══════════════════════════════════════════════════════
⏳ Waiting for application to be ready...

📋 AUTHENTICATION TESTS
───────────────────────────────────────────────────────
📝 Testing Login Page...
✓ Navigated to login page
✓ Email input field found
✓ Password input field found
✓ Submit button found

📋 PERFORMANCE & UI TESTS
───────────────────────────────────────────────────────
📝 Testing Page Load Time...
✓ Page loaded in 1234ms
✅ Page load time is acceptable

📊 TEST RESULTS SUMMARY
═══════════════════════════════════════════════════════
✅ Testing Login Page
✅ Testing Login with Blank Fields
✅ Testing Navigation Elements
✅ Testing Page Load Time
✅ Testing Element Visibility
✅ Testing Responsiveness
✅ Testing for Browser Console Errors
───────────────────────────────────────────────────────
Total Tests: 7
✅ Passed: 7
❌ Failed: 0
Success Rate: 100%
═══════════════════════════════════════════════════════
```

---

## Troubleshooting

### Error: "Cannot find module tests/runner.js"
✅ **FIXED** - runner.js has been created

### Error: "WebDriver initialization failed"
- Make sure Firefox or Chrome is installed
- Or specify a different browser: `TEST_BROWSER=chrome npm test`

### Tests timeout after 10 seconds
- Application may not be running on localhost:5173
- Start it first: `npm run dev` in another terminal

### Port 5173 already in use
```bash
# Kill the process using port 5173
lsof -i :5173
kill -9 <PID>

# Then start fresh
npm run dev
```

---

## Next Steps

1. ✅ Start frontend: `npm run dev`
2. ✅ Run tests: `npm test`
3. ✅ Check results
4. ✅ Fix any failures

---

## Complete Test Suite

For the full 49-test suite with all features:

```bash
npm run test:webdriver:all
```

This will run:
- 4 form validation tests
- 8 authentication tests
- 7 form interaction tests
- 9 navigation tests
- 10 responsive design tests
- 11 UI/UX tests

---

**Created:** March 26, 2026  
**Status:** ✅ Ready to Use
