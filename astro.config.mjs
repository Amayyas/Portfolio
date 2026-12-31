// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://amayyas.me',
  // Already the default, but `cf build` only packages the site when it is written here.
  output: 'static',
  i18n: { locales: ['fr'], defaultLocale: 'fr' },
  // Downloaded during the build, then served by the site itself.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Overpass',
      cssVariable: '--font-overpass',
      weights: ['100 900'],
      styles: ['normal'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
