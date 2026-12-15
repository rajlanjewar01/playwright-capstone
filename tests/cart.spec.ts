import { test, expect } from '../fixtures/test-fixtures';

test.describe('Cart Tests', () => {

  test('should add products to cart and verify', async ({ homePage, productsPage, cartPage }) => {
    await homePage.goToHomePage();
    await homePage.clickProducts();

    await productsPage.addProductToCart(0);
    await productsPage.clickContinueShopping();
    await productsPage.addProductToCart(1);
    await productsPage.clickViewCart();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);
  });

  test('should remove a product from cart', async ({ homePage, productsPage, cartPage }) => {
    await homePage.goToHomePage();
    await homePage.clickProducts();

    await productsPage.addProductToCart(0);
    await productsPage.clickViewCart();

    expect(await cartPage.getCartItemCount()).toBe(1);

    await cartPage.removeItem(0);

    expect(await cartPage.isCartEmpty()).toBeTruthy();
  });
});
