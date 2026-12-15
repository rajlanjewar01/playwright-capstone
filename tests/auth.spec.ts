import { test, expect } from '../fixtures/test-fixtures';
import { generateRandomEmail } from '../utils/helpers';
import userData from '../testdata/users.json';

test.describe('User Authentication Tests', () => {

  test('should register a new user successfully', async ({ homePage, loginPage }) => {
    const email = generateRandomEmail();

    await homePage.goToHomePage();
    await homePage.clickLogin();
    await loginPage.startSignup(userData.registrationUser.name, email);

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

    const message = await loginPage.getAccountCreatedText();
    expect(message).toContain('Account Created');

    await loginPage.clickContinueAfterSignup();
    expect(await homePage.isLoggedIn()).toBeTruthy();
  });

  test('should login and logout successfully', async ({ homePage, loginPage, page }) => {
    const email = generateRandomEmail();

    await homePage.goToHomePage();
    await homePage.clickLogin();
    await loginPage.startSignup('Login Test User', email);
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

    await homePage.clickLogout();
    await expect(page).toHaveURL(/login|logout/);

    await loginPage.login(email, userData.registrationUser.password);
    expect(await homePage.isLoggedIn()).toBeTruthy();

    await homePage.clickLogout();
    await expect(page).toHaveURL(/login|logout/);
  });
});
