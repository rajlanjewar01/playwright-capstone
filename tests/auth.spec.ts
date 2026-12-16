import { test, expect } from '../fixtures/test-fixtures';
import { generateRandomEmail } from '../utils/helpers';
import userData from '../testdata/users.json';

test.describe('User Registration, Login and Logout', () => {
  test('should register a new user, logout and login again', async ({ page, homePage, loginPage }) => {
    const user = userData.newUser;
    const email = generateRandomEmail();

    await test.step('Register a new user', async () => {
      await homePage.goToHomePage();
      await homePage.clickLogin();
      await loginPage.startSignup(user.name, email);
      await loginPage.fillAccountDetails(user);
      await expect(loginPage.accountCreatedTitle).toHaveText('Account Created!');
      await loginPage.continueButton.click();
      await expect(homePage.loggedInText).toContainText(user.name);
    });

    await test.step('Logout', async () => {
      await homePage.clickLogout();
      await expect(page).toHaveURL(/login/);
      await expect(homePage.loggedInText).toBeHidden();
    });

    await test.step('Login with the new user', async () => {
      await loginPage.login(email, user.password);
      await expect(homePage.loggedInText).toContainText(user.name);
    });

    await test.step('Logout again', async () => {
      await homePage.clickLogout();
      await expect(homePage.loginLink).toBeVisible();
    });
  });
});
