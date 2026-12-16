import { test, expect } from '../fixtures/test-fixtures';
import productData from '../testdata/products.json';

test.describe('Cart', () => {
  test('should add products to cart and remove them', async ({ productsPage, cartPage }) => {
    const [firstProduct, secondProduct] = productData.cartProducts;

    await test.step('Add two products to the cart', async () => {
      await productsPage.goToProductsPage();
      await productsPage.addProductToCart(firstProduct);
      await productsPage.clickContinueShopping();
      await productsPage.addProductToCart(secondProduct);
      await productsPage.clickViewCart();

      await expect(cartPage.cartRows).toHaveCount(2);
      await expect(cartPage.cartRows.filter({ hasText: firstProduct })).toBeVisible();
      await expect(cartPage.cartRows.filter({ hasText: secondProduct })).toBeVisible();
    });

    await test.step('Remove one product', async () => {
      await cartPage.removeProduct(firstProduct);
      await expect(cartPage.cartRows).toHaveCount(1);
    });

    await test.step('Remove the last product', async () => {
      await cartPage.removeProduct(secondProduct);
      await expect(cartPage.emptyCartMessage).toBeVisible();
    });
  });
});
