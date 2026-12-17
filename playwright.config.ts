import { defineConfig, devices } from '@playwright/test'

const url = 'http://localhost:4173'
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  workers: 2,
  use: {
    ...devices['Desktop Chrome'],
    baseURL: url,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --host localhost --port 4173 --strictPort --bypass-lock',
    url,
    reuseExistingServer: !process.env.CI,
  },
})
