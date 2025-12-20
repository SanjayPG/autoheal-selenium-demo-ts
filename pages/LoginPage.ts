import { WebDriver, WebElement } from 'selenium-webdriver';
import { AutoHealHelper } from '../helpers/AutoHealHelper';

export class LoginPage {
  private driver: WebDriver;
  private autoHeal: any;

  constructor(driver: WebDriver) {
    this.driver = driver;
    this.autoHeal = AutoHealHelper.getAutoHeal(driver);
  }

  async goto(): Promise<void> {
    await this.driver.get('https://www.saucedemo.com');
  }

  async getUsernameInput(): Promise<WebElement> {
    // AutoHeal auto-detects this as By.id('user-name')
    return await this.autoHeal.findElement('#user-name', 'Username input field');
  }

  async getPasswordInput(): Promise<WebElement> {
    // AutoHeal auto-detects this as By.id('password')
    return await this.autoHeal.findElement('passwordwrong', 'Password input field');
  }

  async getLoginButton(): Promise<WebElement> {
    // AutoHeal auto-detects this as By.id('login-button')
    return await this.autoHeal.findElement('Submit-button', 'Login button');
  }

  async login(username: string, password: string): Promise<void> {
    const usernameInput = await this.getUsernameInput();
    const passwordInput = await this.getPasswordInput();
    const loginButton = await this.getLoginButton();

    await usernameInput.sendKeys(username);
    await passwordInput.sendKeys(password);
    await loginButton.click();
  }
}
