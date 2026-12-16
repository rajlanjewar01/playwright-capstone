import { test, expect } from '../fixtures/test-fixtures';
import AxeBuilder from '@axe-core/playwright';

const knownIssues = ['button-name', 'color-contrast', 'link-name'];

test.describe('Accessibility', () => {
  test('homepage should not have new critical accessibility issues', async ({ page, homePage }, testInfo) => {
    await homePage.goToHomePage();

    const results = await new AxeBuilder({ page }).disableRules(knownIssues).analyze();

    await testInfo.attach('accessibility-results', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });

    const criticalIssues = results.violations.filter(v => v.impact === 'critical' || v.impact === 'serious');
    expect(criticalIssues).toEqual([]);
  });
});
