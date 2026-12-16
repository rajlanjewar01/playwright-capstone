import { test, expect } from '../fixtures/test-fixtures';

test.describe('Visual Regression', () => {
  test('homepage should match the baseline screenshot', async ({ page, homePage }) => {
    await homePage.goToHomePage();

    await expect(page).toHaveScreenshot('homepage.png', {
      mask: [homePage.slider],
      maxDiffPixelRatio: 0.01,
    });
  });
});
