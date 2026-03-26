import { Builder } from 'selenium-webdriver';
import firefox from 'selenium-webdriver/firefox.js';
import chrome from 'selenium-webdriver/chrome.js';

const browserType = process.env.TEST_BROWSER || 'firefox';
const baseURL = 'http://localhost:5173';

export async function createDriver() {
  let driver;

  if (browserType === 'chrome') {
    const chromeOptions = new chrome.Options();
    // Uncomment to run headless: chromeOptions.headless();
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(chromeOptions)
      .build();
  } else {
    // Firefox (default)
    const firefoxOptions = new firefox.Options();
    // Uncomment to run headless: firefoxOptions.headless();
    driver = await new Builder()
      .forBrowser('firefox')
      .setFirefoxOptions(firefoxOptions)
      .build();
  }

  return driver;
}

export { baseURL, browserType };
