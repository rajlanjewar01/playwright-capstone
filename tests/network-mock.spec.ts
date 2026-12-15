import { test, expect } from '../fixtures/test-fixtures';

test.describe('Network Interception and Mocking Tests', () => {

  test('should intercept product list API and mock the response', async ({ page }) => {
    await page.route('**/api/productsList', (route) => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          responseCode: 200,
          products: [
            { id: 1, name: 'Mock Product One', price: 'Rs. 500', brand: 'MockBrand' },
            { id: 2, name: 'Mock Product Two', price: 'Rs. 1000', brand: 'MockBrand' },
          ],
        }),
      });
    });

    await page.goto('/api/productsList');

    const bodyText = await page.locator('body').textContent();
    expect(bodyText).toContain('Mock Product One');
    expect(bodyText).toContain('Mock Product Two');
  });

  test('should capture network requests on homepage', async ({ homePage, page }) => {
    const capturedRequests: string[] = [];
    page.on('request', (request) => capturedRequests.push(request.url()));

    await homePage.goToHomePage();

    expect(capturedRequests.length).toBeGreaterThan(0);

    const hasBaseUrl = capturedRequests.some(url => url.includes('automationexercise.com'));
    expect(hasBaseUrl).toBeTruthy();

    console.log(`Total requests captured: ${capturedRequests.length}`);
  });
});
