import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/visual',
  outputDir: 'test-results',
  reporter: [['list']],
  workers: 2,
  use: { baseURL: 'http://127.0.0.1:5173', viewport: { width: 1280, height: 720 }, locale: 'fr-FR' },
  webServer: { command: 'npm run dev', url: 'http://127.0.0.1:5173', reuseExistingServer: true, timeout: 60_000 },
});
