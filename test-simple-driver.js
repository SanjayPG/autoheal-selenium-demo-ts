// Quick test to see if Selenium can find ChromeDriver automatically
const { Builder } = require('selenium-webdriver');

async function testDriver() {
  console.log('Testing ChromeDriver auto-detection...');
  let driver;

  try {
    driver = await new Builder().forBrowser('chrome').build();
    console.log('✅ SUCCESS: ChromeDriver found automatically!');
    await driver.quit();
  } catch (error) {
    console.error('❌ FAILED:', error.message);
  }
}

testDriver();
