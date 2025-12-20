import { Builder, WebDriver } from 'selenium-webdriver';
import { AutoHealLocator, ExecutionStrategy } from '@sdetsanjay/autoheal-locator';
import * as chrome from 'selenium-webdriver/chrome';
import * as path from 'path';

async function runDemo() {
  let driver: WebDriver | null = null;

  try {
    // Start Chrome browser
    console.log('🚀 Starting Chrome browser...');

    // Set ChromeDriver path
    const chromedriverPath = path.join(__dirname, 'node_modules', 'chromedriver', 'lib', 'chromedriver', 'chromedriver.exe');
    process.env.PATH = path.join(__dirname, 'node_modules', 'chromedriver', 'lib', 'chromedriver') + ';' + process.env.PATH;

    const service = new chrome.ServiceBuilder();
    const options = new chrome.Options();

    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeService(service)
      .setChromeOptions(options)
      .build();
    console.log('✅ Chrome started');

    // Initialize AutoHeal
    const autoHeal = AutoHealLocator.builder()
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
    console.log('🌐 Navigating to SauceDemo...');
    await driver.get('https://www.saucedemo.com');

    console.log('=== Example 1: Find by ID (auto-detected) ===');
    // AutoHeal auto-detects that 'user-name' is an ID
    const usernameElement = await autoHeal.findElement('user-name', 'Username input field');
    await usernameElement.sendKeys('standard_user');
    console.log('✅ Username entered');

    console.log('=== Example 2: Find by CSS selector ===');
    const passwordElement = await autoHeal.findElement('#password', 'Password input field');
    await passwordElement.sendKeys('secret_sauce');
    console.log('✅ Password entered');

    console.log('=== Example 3: Find by ID for button ===');
    const loginButton = await autoHeal.findElement('login-button', 'Login button');
    await loginButton.click();
    console.log('✅ Login button clicked');

    // Wait for page load
    await driver.sleep(2000);

    console.log('=== Example 4: Find by CSS selector ===');
    // This selector might break - AutoHeal will heal it automatically
    const productTitle = await autoHeal.findElement('.title', 'Products page title');
    const titleText = await productTitle.getText();
    console.log(`✅ Found title: ${titleText}`);

    console.log('\n🎉 Demo completed successfully!');

    // Cleanup
    autoHeal.shutdown();

  } catch (error) {
    console.error('❌ Error occurred:', error);
  } finally {
    // Close browser
    if (driver) {
      console.log('🔚 Closing browser...');
      await driver.quit();
    }
  }
}

// Run the demo
runDemo();
