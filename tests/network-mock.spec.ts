import { test, expect } from '../fixtures/test-fixtures';
import mockProducts from '../testdata/mock-products.json';

test.describe('Network Interception and Mocking', () => {
  test('should mock the products API and block images', async ({ page, productsPage }) => {
    await test.step('Mock the products list API', async () => {
      await page.route('**/api/productsList', route => route.fulfill({ json: mockProducts }));

      const response = await page.goto('/api/productsList');
      const body = await response?.json();

      expect(body.products).toHaveLength(2);
      expect(body.products[0].name).toBe('Mock Product One');
    });

    await test.step('Block images and check the products page still loads', async () => {
      let blockedImages = 0;
      await page.route(/\.(png|jpg|jpeg|webp)/, route => {
        blockedImages++;
        return route.abort();
      });

      await productsPage.goToProductsPage();

      await expect(productsPage.productNames).not.toHaveCount(0);
      expect(blockedImages).toBeGreaterThan(0);
    });
  });
});
