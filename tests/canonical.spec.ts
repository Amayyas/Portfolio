import { expect, test } from '@playwright/test';
import { pages } from './pages';

for (const path of pages) {
  test(`${path} declares its canonical URL`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      // Astro gives the address of `404.html` as `/404/`.
      `https://amayyas.me${path.replace(/\.html$/, '/')}`,
    );
  });
}
