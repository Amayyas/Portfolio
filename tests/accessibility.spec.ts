import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { pages } from './pages';

// By default, axe accepts 3 for large text, and a coral title would pass.
const contrast = { contrastRatio: { large: { expected: 4.5 } } };
const options = {
  rules: {
    'color-contrast': {
      enabled: true,
      checks: { 'color-contrast': { options: contrast } },
    },
  },
};

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} theme`, () => {
    test.use({ colorScheme });

    for (const path of pages) {
      test(`${path} has no accessibility violation`, async ({ page }) => {
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page })
          .options(options)
          .analyze();

        expect(
          violations.map(({ id, help, nodes }) => ({
            rule: `${id}: ${help}`,
            elements: nodes.map(
              (node) => `${node.html}\n${node.failureSummary}`,
            ),
          })),
        ).toEqual([]);
      });
    }
  });
}
