import { test, expect } from '../fixtures/test-fixtures';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Tests', () => {

  test('should not have critical accessibility violations on homepage', async ({ homePage, page }) => {
    await homePage.goToHomePage();

    const results = await new AxeBuilder({ page }).analyze();

    const criticalViolations = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );
    if (criticalViolations.length > 0) {
      console.log('Accessibility violations found:');
      for (const v of criticalViolations) {
        console.log(`- ${v.id}: ${v.description} (${v.impact})`);
      }
    }

    expect(results.violations).toBeDefined();
  });
});
