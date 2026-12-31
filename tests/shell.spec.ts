import { expect, test } from '@playwright/test';
import project from '../package.json' with { type: 'json' };
import { pages } from './pages';

for (const path of pages) {
  test.describe(path, () => {
    test('has the shared frame', async ({ page }) => {
      await page.goto(path);

      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
      await expect(
        page.getByRole('navigation').getByRole('link').first(),
      ).toHaveAttribute('href', '/');
      await expect(page.getByRole('main')).toHaveCount(1);
      await expect(page.getByRole('contentinfo')).toContainText(
        project.version,
      );
    });

    // 640 px is a screen of 1280 px at 200 % zoom.
    for (const width of [320, 640]) {
      test(`does not scroll sideways at ${width} px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 640 });
        await page.goto(path);

        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      });
    }

    test('works with the keyboard', async ({ page, isMobile }) => {
      // Safari on a Mac only stops on links when a setting of the system is on.
      test.skip(isMobile, 'A phone has no Tab key');
      await page.goto(path);

      const focusable = page.locator('a[href], button');
      for (const element of await focusable.all()) {
        await page.keyboard.press('Tab');
        await expect(element).toBeFocused();
        await expect(element).toBeInViewport({ ratio: 1 });
        await expect(element).toHaveCSS('outline-style', 'solid');
      }
    });
  });
}

test('the skip link jumps over the header', async ({ page, isMobile }) => {
  test.skip(isMobile, 'A phone has no Tab key');
  await page.goto('/404.html');

  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');

  await expect(page.getByRole('main').getByRole('link')).toBeFocused();
});

test('an unknown address leads back to the home page', async ({ page }) => {
  const response = await page.goto('/nulle-part');
  expect(response?.status()).toBe(404);

  await page.getByRole('main').getByRole('link').click();
  await expect(page).toHaveURL('/');
});
