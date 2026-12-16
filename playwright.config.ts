import { defineConfig, devices } from '@playwright/test';
const executablePath = process.env.CF_CHROMIUM_EXECUTABLE;
export default defineConfig({
  testDir: './tests',
  testMatch: 'theme-switcher.spec.ts',
  fullyParallel: true,
  workers: 2,
  retries: 0,
  use: { baseURL: 'http://127.0.0.1:4173', trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: executablePath ? { executablePath } : {} } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://127.0.0.1:4173/demos/theme-switcher/demo.html',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
