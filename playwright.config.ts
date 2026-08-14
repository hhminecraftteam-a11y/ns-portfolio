/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = {
  testDir: './components/__tests__/e2e',
  timeout: 30000,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    headless: process.env.CI === 'true',
  },
}