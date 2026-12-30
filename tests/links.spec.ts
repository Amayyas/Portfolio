import { expect, test } from '@playwright/test';

test('every internal link leads somewhere', async ({ page, baseURL }) => {
  const home = new URL('/', baseURL).href;
  // Each page, with the ids that an anchor can point to. `null` is a file, such as a PDF.
  const visited = new Map<string, Set<string> | null>();
  const broken: string[] = [];
  const queue = [{ from: 'the test', link: home }];

  for (const { from, link } of queue) {
    const { origin, href, hash } = new URL(link);
    if (origin !== new URL(home).origin) continue;
    const address = href.replace(/#.*$/, '');

    if (!visited.has(address)) {
      const response = await page.request.get(address);
      if (!response.ok()) {
        broken.push(`${from} → ${link}: status ${response.status()}`);
        continue;
      }
      if (!response.headers()['content-type']?.includes('text/html')) {
        visited.set(address, null);
        continue;
      }
      await page.goto(address);
      const { ids, links } = await page.evaluate(() => ({
        ids: [...document.querySelectorAll('[id]')].map(({ id }) => id),
        links: [...document.querySelectorAll('a[href]')].map(
          (a) => new URL(a.getAttribute('href')!, document.baseURI).href,
        ),
      }));
      visited.set(address, new Set(ids));
      queue.push(...links.map((link) => ({ from: address, link })));
    }

    const id = decodeURIComponent(hash.slice(1));
    const ids = visited.get(address);
    // The browser goes to the top of the page for `#` and `#top`, whether the id exists or not.
    if (ids && id && id !== 'top' && !ids.has(id)) {
      broken.push(`${from} → ${link}: no element has this id`);
    }
  }

  expect(broken).toEqual([]);
});
