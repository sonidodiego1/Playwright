// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */

const config = ({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries: 2,
  // Test level timeout. Maximum time one test can run for.
  workers: 1,
  timeout: 20*1000,
  // Timeout for assertions
  expect: {
    timeout: 10*1000
  },
  reporter: 'html',

  use: {
      browserName: 'chromium',
      headless : false,
       // Action timeout. Timeout for actions like click, check, select...
      actionTimeout: 10 * 1000,
      navigationTimeout: 30 * 1000,
      // ********** Screenshot by step:
      screenshot: 'on',
      // ********** To log all details (similar to debug mode)
      trace:'on',
  },

});

// Para que la constante config se exporte y se pueda usar en todo el proyecto
module.exports = config