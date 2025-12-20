import { Builder, until, WebDriver } from 'selenium-webdriver';
import { describe, it, before, after } from 'mocha';
import { expect } from 'chai';
import { AutoHealLocator, ExecutionStrategy } from '@sdetsanjay/autoheal-locator';

class TestAutoHealHelper {
  private static instance: AutoHealLocator | null = null;

  static getAutoHeal(driver: WebDriver): AutoHealLocator {
    if (!this.instance) {
      this.instance = AutoHealLocator.builder()
        .withSeleniumDriver(driver)
        .withAIProvider('gemini')
        .withStrategy(ExecutionStrategy.SMART_SEQUENTIAL)
        .build();
      console.log('✅ AutoHeal initialized (simple mode - Gemini with SMART_SEQUENTIAL)');
    }
    return this.instance;
  }

  static reset(): void {
    if (this.instance) {
      this.instance.shutdown();
      this.instance = null;
    }
  }
}

describe('Simple login test — AutoHeal', function () {
  this.timeout(120_000);
  let driver: WebDriver;

  before(async () => {
    try {
      console.log('Starting WebDriver...');
      driver = await new Builder().forBrowser('chrome').build();
      console.log('WebDriver started');
    } catch (err) {
      console.error('Error starting WebDriver:', err);
      throw err;
    }
  });

  after(async () => {
    TestAutoHealHelper.reset();
    if (driver) {
      await driver.quit();
    }
  });

  it('logs in successfully using AutoHeal locators', async () => {
    const autoheal = TestAutoHealHelper.getAutoHeal(driver);

    await driver.get('https://www.saucedemo.com/');

    //const element = await driver.findElement(By.id('username'));

// Use AutoHeal wrapper to find username / password / login button
    const element = await autoheal.findElement('username', 'Username input field');
    const username = await autoheal.findElement(user-name', 'Username input');
    const password = await autoheal.findElement(driver, 'password', 'Password input');
    const loginBtn = await autoheal.findElement(driver, 'login-button', 'Login button');

    await username.sendKeys('standard_user');
    await password.sendKeys('secret_sauce');
    await loginBtn.click();

    // Wait for inventory page element via AutoHeal
    const inventory = await autoheal.findElement(driver, '.inventory_list', 'Inventory list');
    await driver.wait(until.elementIsVisible(inventory), 5000);

    const url = await driver.getCurrentUrl();
    expect(url).to.contain('inventory');
  });
});
