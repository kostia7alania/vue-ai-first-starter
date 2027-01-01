import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './src',
  testMatch: '**/test/*.e2e.ts',
  fullyParallel: true,
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4173', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: process.env.PAGES_BASE
      ? `pnpm build --base=${process.env.PAGES_BASE} && pnpm preview --base=${process.env.PAGES_BASE} --port 4173 --strictPort`
      : 'pnpm build && pnpm preview --port 4173 --strictPort',
    url: `http://127.0.0.1:4173${process.env.PAGES_BASE || '/'}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
