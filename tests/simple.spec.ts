import { Builder, WebDriver } from 'selenium-webdriver';
import { expect } from 'chai';
import { AutoHealLocator, ExecutionStrategy } from '@sdetsanjay/autoheal-locator';
import * as chrome from 'selenium-webdriver/chrome';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

describe('Simple AutoHeal Tests', () => {
  let driver: WebDriver;
  let autoHeal: AutoHealLocator;

  before(async function() {
    this.timeout(60000);


    process.env.PATH = path.join(__dirname, '..', 'node_modules', 'chromedriver', 'lib', 'chromedriver') + ';' + process.env.PATH;

    const service = new chrome.ServiceBuilder();
    const options = new chrome.Options();

    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeService(service)
      .setChromeOptions(options)
      .build();

    await driver.manage().window().maximize();
  });

  beforeEach(async function() {
    this.timeout(30000);

    // Create AutoHeal instance for Selenium
    autoHeal = AutoHealLocator.builder()
      .withSeleniumDriver(driver)
      .withAIProvider('gemini') // Default: gemini-1.5-flash-latest
      // Switch to Groq: .withAIProvider('groq')
      // Override model: .withAIProvider('gemini', undefined, 'gemini-2.0-flash-exp')
      .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
      .build();

    // Clear cache to force AI healing (useful for testing token usage)
    console.log('🗑️  Clearing cache to force AI healing...');
    autoHeal.clearCache();

    // Navigate to test site
    await driver.get('https://www.saucedemo.com');
  });

  afterEach(async function() {
    // Cleanup AutoHeal
    if (autoHeal) {
      autoHeal.shutdown();
    }
  });

  after(async function() {
    this.timeout(10000);
    if (driver) {
      await driver.quit();
    }
  });

  it('should login successfully using direct AutoHeal approach', async function() {
    this.timeout(60000);

    console.log('=== Example 1: Find by ID (auto-detected) ===');
    // AutoHeal auto-detects that 'user-name' is an ID
    const usernameElement = await autoHeal.findElement('#user-name', 'Username input field');
    await usernameElement.sendKeys('standard_user');

    console.log('=== Example 2: Find by CSS selector ===');
    const passwordElement = await autoHeal.findElement('#password-wrong', 'Password input field');
    await passwordElement.sendKeys('secret_sauce');

    console.log('=== Example 3: Find by ID for button ===');
    const loginButton = await autoHeal.findElement('Submit-button', 'Login button');
    await loginButton.click();

    // Wait for page load
    await driver.sleep(2000);

    console.log('=== Example 4: Find by CSS selector ===');
    // This selector might break - AutoHeal will heal it automatically
    const productTitle = await autoHeal.findElement('.title', 'Products page title');
    const titleText = await productTitle.getText();
    console.log(`Found title: ${titleText}`);

    expect(titleText).to.equal('Products');
  });
});
