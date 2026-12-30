import { globSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Read from the build, so that a page without any link to it is checked too.
const pages = globSync('**/*.html', { cwd: 'dist' }).map(
  (file) => '/' + file.replace(/(^|\/)index\.html$/, '$1'),
);

for (const path of pages) {
  test(`${path} has no accessibility violation`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();

    expect(
      violations.map(({ id, help, nodes }) => ({
        rule: `${id}: ${help}`,
        elements: nodes.map((node) => `${node.html}\n${node.failureSummary}`),
      })),
    ).toEqual([]);
  });
}
