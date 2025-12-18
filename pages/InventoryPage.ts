import { WebDriver, WebElement } from 'selenium-webdriver';
import { AutoHealHelper } from '../helpers/AutoHealHelper';

export class InventoryPage {
  private driver: WebDriver;
  private autoHeal: any;

  constructor(driver: WebDriver) {
    this.driver = driver;
    this.autoHeal = AutoHealHelper.getAutoHeal(driver);
  }

  async getPageTitle(): Promise<WebElement> {
    // CSS selector
    return await this.autoHeal.findElement('.title', 'Products page title');
  }

  async getTitleText(): Promise<string> {
    const titleElement = await this.getPageTitle();
    return await titleElement.getText();
  }

  async addProductToCart(productName: string): Promise<void> {
    // Attribute selector
    const addToCartButton = await this.autoHeal.findElement(
      `[data-test="add-to-cart-${productName}"]`,
      `Add to cart button for ${productName}`
    );
    await addToCartButton.click();
  }

  async getCartItemCount(): Promise<number> {
    const cartBadge = await this.autoHeal.findElement(
      '.shopping_cart_badge',
      'Shopping cart badge'
    );
    const text = await cartBadge.getText();
    return parseInt(text || '0', 10);
  }
}
