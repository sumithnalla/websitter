import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/visual',
  testMatch: 'responsive-qa.spec.ts',
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    reducedMotion: 'reduce',
  },
  projects: [
    { name: 'firefox-mobile', use: { browserName: 'firefox', viewport: { width: 375, height: 812 } } },
    { name: 'webkit-mobile', use: { browserName: 'webkit', viewport: { width: 375, height: 812 } } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
