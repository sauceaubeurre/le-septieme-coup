import { defineConfig, devices } from '@playwright/test';
import { GPU } from './tests/visual/support.ts';

export default defineConfig({
  testDir: 'tests/visual',
  outputDir: 'test-results',
  reporter: [['list']],
  workers: 2,
  use: { baseURL: 'http://127.0.0.1:5173', viewport: { width: 1280, height: 720 }, locale: 'fr-FR' },
  // Chaque spec passe dans les deux navigateurs ; la carte graphique est demandée à Chromium comme chez un joueur.
  projects: [
    { name: 'chromium', use: { ...GPU } },
    { name: 'firefox', use: { browserName: 'firefox', viewport: devices['Desktop Firefox'].viewport } },
  ],
  webServer: { command: 'npm run dev', url: 'http://127.0.0.1:5173', reuseExistingServer: true, timeout: 60_000 },
});
