import { Builder, WebDriver } from 'selenium-webdriver';
import { expect } from 'chai';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { AutoHealHelper } from '../helpers/AutoHealHelper';
import * as chrome from 'selenium-webdriver/chrome';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

describe('Login Tests with AutoHeal (Selenium)', () => {
  let driver: WebDriver;
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  before(async function() {
    this.timeout(60000);

    // Note: While Selenium 4.x has Selenium Manager for auto-downloading drivers,
    // explicitly setting the PATH ensures the locally installed chromedriver from npm is used.
    // This provides better control and avoids potential network issues during test runs.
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
    loginPage = new LoginPage(driver);
    inventoryPage = new InventoryPage(driver);
    await loginPage.goto();
  });

  afterEach(async function() {
    const metrics = AutoHealHelper.getMetrics();
    if (metrics) {
      console.log('\n📊 AutoHeal Cache Metrics:');
      console.log(`   Hit Rate: ${(metrics.hitRate * 100).toFixed(2)}%`);
      console.log(`   Total Entries: ${metrics.totalEntries}`);
      console.log(`   Hits: ${metrics.hitCount}, Misses: ${metrics.missCount}`);
    }
  });

  after(async function() {
    this.timeout(10000);
    // Generate AutoHeal reports
    AutoHealHelper.generateReports();

    if (driver) {
      await driver.quit();
    }
    AutoHealHelper.reset();
  });

  it('should login successfully', async function() {
    this.timeout(60000);

    await loginPage.login('standard_user', 'secret_sauce');
    await driver.sleep(1000);

    const titleText = await inventoryPage.getTitleText();
    expect(titleText).to.equal('Products');
  });

  // it('should add product to cart', async function() {
  //   this.timeout(60000);

  //   await loginPage.login('standard_user', 'secret_sauce');
  //   await driver.sleep(1000);

  //   await inventoryPage.addProductToCart('sauce-labs-backpack');
  //   await driver.sleep(500);

  //   const count = await inventoryPage.getCartItemCount();
  //   expect(count).to.equal(1);
  // });
});
