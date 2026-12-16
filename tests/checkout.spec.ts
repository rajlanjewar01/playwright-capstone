import { test, expect } from '../fixtures/test-fixtures';
import { generateRandomEmail } from '../utils/helpers';
import userData from '../testdata/users.json';
import productData from '../testdata/products.json';
import checkoutData from '../testdata/checkout.json';

test.describe('Checkout and Order Placement', () => {
  test('should checkout and place an order', async ({ loginPage, productsPage, cartPage, checkoutPage }) => {
    const user = userData.newUser;
    const card = checkoutData.card;

    await test.step('Register and login a new user', async () => {
      await loginPage.registerNewUser(user, generateRandomEmail());
    });

    await test.step('Add products to the cart', async () => {
      await productsPage.goToProductsPage();
      await productsPage.addProductToCart(productData.cartProducts[0]);
      await productsPage.clickContinueShopping();
      await productsPage.addProductToCart(productData.cartProducts[1]);
      await productsPage.clickViewCart();
    });

    await test.step('Verify the delivery address on checkout', async () => {
      await cartPage.clickProceedToCheckout();
      await expect(checkoutPage.deliveryAddress).toContainText(user.firstName);
      await expect(checkoutPage.deliveryAddress).toContainText(user.address);
      await expect(checkoutPage.deliveryAddress).toContainText(user.city);
    });

    await test.step('Place the order and pay', async () => {
      await checkoutPage.placeOrder(checkoutData.comment);
      await checkoutPage.fillPaymentDetails(card.nameOnCard, card.cardNumber, card.cvc, card.expiryMonth, card.expiryYear);
    });

    await test.step('Validate the order is placed', async () => {
      await expect(checkoutPage.orderPlacedTitle).toHaveText('Order Placed!');
      await expect(checkoutPage.orderConfirmedMessage).toBeVisible();
    });
  });
});
