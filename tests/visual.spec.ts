import { test, expect } from '../fixtures/test-fixtures';

test.describe('Visual Regression Tests', () => {

  test('homepage should match visual snapshot', async ({ homePage, page }) => {
    await homePage.goToHomePage();
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('homepage.png', {
      maxDiffPixelRatio: 0.1,
      fullPage: false,
    });
  });
});
