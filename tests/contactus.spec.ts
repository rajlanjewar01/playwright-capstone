import { test, expect } from '../fixtures/test-fixtures';

test.describe('Contact Us Form Tests', () => {

  test('should submit contact us form successfully', async ({ homePage, contactUsPage, page }) => {
    await homePage.goToHomePage();
    await homePage.clickContactUs();
    await page.waitForLoadState('domcontentloaded');

    await contactUsPage.fillContactForm(
      'Test User',
      'testuser@test.com',
      'Test Subject',
      'This is a test message for the contact form.'
    );

    await contactUsPage.submitForm();
    await page.waitForLoadState('load');
    await page.waitForTimeout(1000);

    const pageText = await contactUsPage.getPageText();
    expect(pageText).toContain('Success');
  });
});
