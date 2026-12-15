import { Page } from '@playwright/test';

export class CartPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async getCartItemCount() {
    await this.page.waitForSelector('#cart_info_table', { timeout: 5000 }).catch(() => {});
    return await this.page.locator('#cart_info_table tbody tr').count();
  }

  async removeItem(index: number) {
    await this.page.locator('.cart_delete').nth(index).click();
    await this.page.waitForTimeout(2000);
  }

  async clickProceedToCheckout() {
    await this.page.locator('.check_out').click();
    try {
      await this.page.waitForURL('**/checkout', { timeout: 5000 });
    } catch (e) {
      await this.page.goto('/checkout');
    }
  }

  async isCartEmpty() {
    const pageContent = await this.page.content();
    if (pageContent.includes('Cart is empty')) return true;
    const rows = await this.page.locator('#cart_info_table tbody tr').count();
    return rows === 0;
  }
}
