import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly productsLink: Locator;
  readonly loginLink: Locator;
  readonly logoutLink: Locator;
  readonly contactUsLink: Locator;
  readonly loggedInText: Locator;
  readonly slider: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsLink = page.locator('#header a[href="/products"]');
    this.loginLink = page.locator('#header a[href="/login"]');
    this.logoutLink = page.locator('#header a[href="/logout"]');
    this.contactUsLink = page.locator('#header a[href="/contact_us"]');
    this.loggedInText = page.locator('#header').getByText('Logged in as');
    this.slider = page.locator('#slider');
  }

  async goToHomePage() {
    await this.page.goto('/');
  }

  async clickProducts() {
    await this.productsLink.click();
    await this.page.waitForURL('**/products');
  }

  async clickLogin() {
    await this.loginLink.click();
    await this.page.waitForURL('**/login');
  }

  async clickLogout() {
    await this.logoutLink.click();
    await this.page.waitForURL('**/login');
  }

  async clickContactUs() {
    await this.contactUsLink.click();
    await this.page.waitForURL('**/contact_us');
  }
}
