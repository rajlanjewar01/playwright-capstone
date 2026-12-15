import { Page } from '@playwright/test';

export class ContactUsPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillContactForm(name: string, email: string, subject: string, message: string) {
    await this.page.getByPlaceholder('Name').fill(name);
    await this.page.getByPlaceholder('Email', { exact: true }).fill(email);
    await this.page.getByPlaceholder('Subject').fill(subject);
    await this.page.getByPlaceholder('Your Message Here').fill(message);
  }

  async submitForm() {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.page.getByRole('button', { name: 'Submit' }).click();
  }

  async getPageText() {
    return await this.page.locator('#contact-page').textContent() || '';
  }
}
