import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly deliveryAddress: Locator;
  readonly commentBox: Locator;
  readonly placeOrderButton: Locator;
  readonly orderPlacedTitle: Locator;
  readonly orderConfirmedMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.deliveryAddress = page.locator('#address_delivery');
    this.commentBox = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
    this.orderPlacedTitle = page.locator('[data-qa="order-placed"]');
    this.orderConfirmedMessage = page.getByText('Congratulations! Your order has been confirmed!');
  }

  async placeOrder(comment: string) {
    await this.commentBox.fill(comment);
    await this.placeOrderButton.click();
    await this.page.waitForURL('**/payment');
  }

  async fillPaymentDetails(nameOnCard: string, cardNumber: string, cvc: string, month: string, year: string) {
    await this.page.locator('[data-qa="name-on-card"]').fill(nameOnCard);
    await this.page.locator('[data-qa="card-number"]').fill(cardNumber);
    await this.page.locator('[data-qa="cvc"]').fill(cvc);
    await this.page.locator('[data-qa="expiry-month"]').fill(month);
    await this.page.locator('[data-qa="expiry-year"]').fill(year);
    await this.page.locator('[data-qa="pay-button"]').click();
  }
}
