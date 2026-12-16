import { defineConfig, devices } from '@playwright/test';
import { envConfig } from './config/env.config';

export default defineConfig({
  testDir: './tests',
  timeout: envConfig.testTimeout,
  expect: {
    timeout: envConfig.expectTimeout,
  },
  fullyParallel: false,
  workers: envConfig.workers,
  retries: envConfig.retries,
  reporter: [
    ['html', { outputFolder: envConfig.reportFolder, open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: envConfig.baseURL,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});
