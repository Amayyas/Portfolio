import { expect, test } from '@playwright/test';
import { pages } from './pages';

test('the page follows the system, and data-theme overrides it', async ({
  page,
}) => {
  const background = async (system: 'light' | 'dark', chosen = '') => {
    await page.emulateMedia({ colorScheme: system });
    return page.evaluate((theme) => {
      document.documentElement.dataset.theme = theme;
      return getComputedStyle(document.body).backgroundColor;
    }, chosen);
  };

  await page.goto('/');
  const light = await background('light');
  const dark = await background('dark');

  expect(dark).not.toBe(light);
  expect(await background('light', 'dark')).toBe(dark);
  expect(await background('dark', 'light')).toBe(light);
});

for (const system of ['light', 'dark'] as const) {
  const chosen = system === 'light' ? 'dark' : 'light';

  test.describe(`on a ${system} system`, () => {
    test.use({ colorScheme: system });

    test('the toggle announces its state and follows the system until a choice', async ({
      page,
    }) => {
      const toggle = page.getByRole('button', { name: 'Thème sombre' });
      const pressed = (theme: string) => String(theme === 'dark');
      await page.goto('/');
      await expect(toggle).toHaveAttribute('aria-pressed', pressed(system));

      await page.emulateMedia({ colorScheme: chosen });
      await expect(toggle).toHaveAttribute('aria-pressed', pressed(chosen));
      await page.emulateMedia({ colorScheme: system });
      await expect(toggle).toHaveAttribute('aria-pressed', pressed(system));

      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-pressed', pressed(chosen));
      await page.emulateMedia({ colorScheme: chosen });
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-pressed', pressed(system));
    });

    test('the choice is there before the body, on every page', async ({
      page,
    }) => {
      // Nothing can be painted before the body exists.
      await page.addInitScript(() => {
        new MutationObserver((_, observer) => {
          if (!document.body) return;
          observer.disconnect();
          Object.assign(window, {
            firstTheme: document.documentElement.dataset.theme,
          });
        }).observe(document, { childList: true, subtree: true });
      });
      const firstTheme = () =>
        page.evaluate(() => (window as { firstTheme?: string }).firstTheme);

      await page.goto('/');
      expect(await firstTheme()).toBeUndefined();
      await page.getByRole('button', { name: 'Thème sombre' }).click();

      await page.reload();
      expect(await firstTheme()).toBe(chosen);
      for (const path of pages) {
        await page.goto(path);
        expect(await firstTheme()).toBe(chosen);
        await expect(page.locator('html')).toHaveCSS('color-scheme', chosen);
      }
    });
  });
}

test('a page restored by the Back button takes the last choice', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');

  // Playwright turns off the cache of the Back button: this is what the page gets from it.
  await page.evaluate(() => {
    localStorage.setItem('theme', 'dark');
    dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });

  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  await expect(
    page.getByRole('button', { name: 'Thème sombre', pressed: true }),
  ).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the site follows the system and hides the toggle', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.locator('header button')).toBeHidden();

    const background = () =>
      page
        .locator('body')
        .evaluate((body) => getComputedStyle(body).backgroundColor);
    await page.emulateMedia({ colorScheme: 'light' });
    const light = await background();
    await page.emulateMedia({ colorScheme: 'dark' });
    expect(await background()).not.toBe(light);
  });
});

for (const path of pages) {
  test(`${path} loads nothing from another domain`, async ({
    page,
    baseURL,
  }) => {
    const origins = new Set<string>();
    page.on('request', (request) => origins.add(new URL(request.url()).origin));

    await page.goto(path, { waitUntil: 'networkidle' });

    expect([...origins]).toEqual([baseURL]);
  });
}
