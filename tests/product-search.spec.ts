import { test, expect } from '../fixtures/test-fixtures';
import productData from '../testdata/products.json';

test.describe('Product Search Tests', () => {

  test('should search for a product and get results', async ({ homePage, productsPage }) => {
    await homePage.goToHomePage();
    await homePage.clickProducts();

    await productsPage.searchProduct(productData.searchTerm);

    const resultsCount = await productsPage.getSearchResultsCount();
    expect(resultsCount).toBeGreaterThan(0);

    const productNames = await productsPage.getSearchResultNames();
    const hasMatch = productNames.some(
      name => name.toLowerCase().includes(productData.searchTerm.toLowerCase())
    );
    expect(hasMatch).toBeTruthy();
  });
});
