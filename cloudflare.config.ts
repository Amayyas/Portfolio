import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'portfolio',
    compatibilityDate: '2026-12-30',
    assets: { notFoundHandling: '404-page' },
    domains: ['amayyas.me'],
    workersDev: false,
    // Takes the value of `workersDev` by default, and pull requests would lose their preview.
    previewUrls: true,
  },
});
