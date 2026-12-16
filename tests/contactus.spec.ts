import { test, expect } from '../fixtures/test-fixtures';
import contactData from '../testdata/contact.json';

test.describe('Contact Us Form', () => {
  test('should validate and submit the contact us form', async ({ homePage, contactUsPage }) => {
    await homePage.goToHomePage();
    await homePage.clickContactUs();

    await test.step('Form is not submitted when email is invalid', async () => {
      await contactUsPage.fillContactForm(contactData.name, 'invalid-email', contactData.subject, contactData.message);
      await contactUsPage.submitButton.click();
      const isEmailValid = await contactUsPage.emailInput.evaluate((input: HTMLInputElement) => input.checkValidity());
      expect(isEmailValid).toBe(false);
      await expect(contactUsPage.successMessage).toBeHidden();
    });

    await test.step('Form is submitted with valid data', async () => {
      await contactUsPage.fillContactForm(contactData.name, contactData.email, contactData.subject, contactData.message);
      await contactUsPage.submitForm();
      await expect(contactUsPage.successMessage).toHaveText('Success! Your details have been submitted successfully.');
    });
  });
});
