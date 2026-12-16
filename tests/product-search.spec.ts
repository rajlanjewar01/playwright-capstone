import { test, expect } from '../fixtures/test-fixtures';
import productData from '../testdata/products.json';

test.describe('Product Search', () => {
  for (const searchTerm of productData.searchTerms) {
    test(`should search products for "${searchTerm}"`, async ({ homePage, productsPage }) => {
      await homePage.goToHomePage();
      await homePage.clickProducts();

      await productsPage.searchProduct(searchTerm);

      await expect(productsPage.productNames).not.toHaveCount(0);
      const matchingProducts = productsPage.productNames.filter({ hasText: new RegExp(searchTerm, 'i') });
      await expect(matchingProducts).not.toHaveCount(0);
    });
  }
});
