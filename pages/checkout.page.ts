import { Page } from '@playwright/test';

export class CheckoutPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async getDeliveryAddressText() {
    return await this.page.locator('#address_delivery').textContent() || '';
  }

  async addComment(comment: string) {
    await this.page.fill('textarea[name="message"]', comment);
  }

  async clickPlaceOrder() {
    await this.page.click('a.check_out');
  }

  async fillPaymentDetails(
    nameOnCard: string, cardNumber: string, cvc: string,
    expiryMonth: string, expiryYear: string
  ) {
    await this.page.fill('input[name="name_on_card"]', nameOnCard);
    await this.page.fill('input[name="card_number"]', cardNumber);
    await this.page.fill('input[data-qa="cvc"]', cvc);
    await this.page.fill('input[data-qa="expiry-month"]', expiryMonth);
    await this.page.fill('input[data-qa="expiry-year"]', expiryYear);
    await this.page.click('#submit');
  }

  async getOrderConfirmationText() {
    return await this.page.locator('h2[data-qa="order-placed"]').textContent() || '';
  }
}
