import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartRows: Locator;
  readonly emptyCartMessage: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.emptyCartMessage = page.locator('#empty_cart');
    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
  }

  async removeProduct(productName: string) {
    const row = this.cartRows.filter({ hasText: productName });
    await row.locator('.cart_quantity_delete').click();
    await row.waitFor({ state: 'detached' });
  }

  async clickProceedToCheckout() {
    await this.proceedToCheckoutButton.click();
    await this.page.waitForURL('**/checkout');
  }
}
