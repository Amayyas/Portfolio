// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://amayyas.me',
  // Already the default, but `cf build` only packages the site when it is written here.
  output: 'static',
});
