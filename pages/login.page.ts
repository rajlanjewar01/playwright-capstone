import { Page } from '@playwright/test';

export class LoginPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async startSignup(name: string, email: string) {
    await this.page.fill('input[data-qa="signup-name"]', name);
    await this.page.fill('input[data-qa="signup-email"]', email);
    await this.page.click('button[data-qa="signup-button"]');
  }

  async fillRegistrationDetails(
    password: string, firstName: string, lastName: string, company: string,
    address: string, country: string, state: string, city: string,
    zipcode: string, mobileNumber: string
  ) {
    await this.page.click('#id_gender1');
    await this.page.fill('#password', password);
    await this.page.selectOption('#days', '15');
    await this.page.selectOption('#months', '6');
    await this.page.selectOption('#years', '1995');
    await this.page.fill('#first_name', firstName);
    await this.page.fill('#last_name', lastName);
    await this.page.fill('#company', company);
    await this.page.fill('#address1', address);
    await this.page.selectOption('#country', country);
    await this.page.fill('#state', state);
    await this.page.fill('#city', city);
    await this.page.fill('#zipcode', zipcode);
    await this.page.fill('#mobile_number', mobileNumber);
    await this.page.click('button[data-qa="create-account"]');
  }

  async getAccountCreatedText() {
    return await this.page.locator('h2[data-qa="account-created"]').textContent() || '';
  }

  async clickContinueAfterSignup() {
    await this.page.click('a[data-qa="continue-button"]');
  }

  async login(email: string, password: string) {
    await this.page.fill('input[data-qa="login-email"]', email);
    await this.page.fill('input[data-qa="login-password"]', password);
    await this.page.click('button[data-qa="login-button"]');
  }
}
