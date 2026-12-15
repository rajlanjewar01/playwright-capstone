import { Page } from '@playwright/test';

export class HomePage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goToHomePage() {
    await this.page.goto('/');
    try {
      await this.page.locator('button.fc-cta-consent').click({ timeout: 3000 });
    } catch (e) {
    }
  }

  async clickProducts() {
    await this.page.click('a[href="/products"]');
    try {
      await this.page.waitForURL('**/products', { timeout: 10000 });
    } catch (e) {
      await this.page.goto('/products');
    }
  }

  async clickCart() {
    await this.page.click('a[href="/view_cart"]');
  }

  async clickLogin() {
    await this.page.click('a[href="/login"]');
  }

  async clickLogout() {
    await this.page.click('a[href="/logout"]');
  }

  async clickContactUs() {
    await this.page.click('a[href="/contact_us"]');
  }

  async isLoggedIn() {
    return await this.page.locator('a[href="/logout"]').isVisible();
  }
}
