import { test, expect } from '../fixtures/test-fixtures';
import { generateRandomEmail } from '../utils/helpers';
import userData from '../testdata/users.json';

test.describe('Checkout and Order Placement Tests', () => {

  test('should complete full checkout flow and place order', async ({
    homePage, loginPage, productsPage, cartPage, checkoutPage
  }) => {
    const email = generateRandomEmail();
    await homePage.goToHomePage();
    await homePage.clickLogin();
    await loginPage.startSignup('Checkout User', email);
    await loginPage.fillRegistrationDetails(
      userData.registrationUser.password,
      userData.registrationUser.firstName,
      userData.registrationUser.lastName,
      userData.registrationUser.company,
      userData.registrationUser.address,
      userData.registrationUser.country,
      userData.registrationUser.state,
      userData.registrationUser.city,
      userData.registrationUser.zipcode,
      userData.registrationUser.mobileNumber,
    );
    await loginPage.clickContinueAfterSignup();

    await homePage.clickProducts();
    await productsPage.addProductToCart(0);
    await productsPage.clickContinueShopping();
    await productsPage.addProductToCart(1);
    await productsPage.clickViewCart();

    await cartPage.clickProceedToCheckout();

    const addressText = await checkoutPage.getDeliveryAddressText();
    expect(addressText).toContain(userData.registrationUser.firstName);

    await checkoutPage.addComment('Please deliver between 9am and 5pm');
    await checkoutPage.clickPlaceOrder();

    await checkoutPage.fillPaymentDetails('Test User', '4111111111111111', '123', '12', '2026');

    const confirmText = await checkoutPage.getOrderConfirmationText();
    expect(confirmText).toContain('Order Placed');
  });
});
