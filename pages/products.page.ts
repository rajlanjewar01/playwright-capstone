import { Page } from '@playwright/test';

export class ProductsPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async searchProduct(productName: string) {
    await this.page.fill('#search_product', productName);
    await this.page.click('#submit_search');
  }

  async getSearchResultsCount() {
    await this.page.waitForSelector('.productinfo', { timeout: 10000 }).catch(() => {});
    return await this.page.locator('.productinfo').count();
  }

  async getSearchResultNames() {
    const names: string[] = [];
    const products = this.page.locator('.productinfo p');
    const count = await products.count();
    for (let i = 0; i < count; i++) {
      const text = await products.nth(i).textContent();
      if (text) names.push(text.trim());
    }
    return names;
  }

  async addProductToCart(index: number) {
    await this.page.waitForLoadState('domcontentloaded');
    const product = this.page.locator('.product-image-wrapper').nth(index);
    await product.hover();
    await product.locator('.add-to-cart').first().click();
    await this.page.waitForSelector('.modal-dialog', { state: 'visible' });
  }

  async clickContinueShopping() {
    await this.page.click('button.close-modal');
  }

  async clickViewCart() {
    await this.page.locator('p a[href="/view_cart"]').click();
  }
}
