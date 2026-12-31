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
