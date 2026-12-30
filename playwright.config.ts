import { defineConfig, devices } from '@playwright/test';

// Not the port of `astro dev`, so that the tests never run on the development site.
const baseURL = 'http://localhost:4322';

export default defineConfig({
  testDir: 'tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: devices['iPhone 15'] },
  ],
  webServer: {
    // Without --ignore-lock, Astro moves the server to the background when an AI agent runs the tests.
    command: 'npm run preview -- --port 4322 --ignore-lock',
    url: baseURL,
  },
});
