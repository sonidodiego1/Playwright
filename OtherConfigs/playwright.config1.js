//Custom configuration file by me, we can have many different configuration files
//To run this custom config file we can use this command: npx playwright test tests/023-ClientAppPOM.spec.js --config playwright.config1.js --project=chromeproject
// // @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */

const config = ({
  testDir: './tests',
  // Re-try failed test cases:
  retries : 1,
  //Number of spec files (windows) in parallel by default is 5
  workers: 3,
  // Test level timeout. Maximum time one test can run for.
  timeout: 20 * 1000,
  // Timeout for assertions
  expect: {
    timeout: 10 * 1000
  },
  reporter: 'html',

  projects: [
    {
      name: 'safariproject',
      use: {
        browserName: 'webkit',
        headless: true,
        // Action timeout. Timeout for actions like click, check, select...
        actionTimeout: 10 * 1000,
        navigationTimeout: 30 * 1000,
        // ********** Screenshot by step:
        screenshot: 'on',
        // ********** To log all details (similar to debug mode)
        trace: 'on',
      }
    },
    {
      name: 'chromeproject',
      use: {
        browserName: 'chromium',
        headless: false,
        // Action timeout. Timeout for actions like click, check, select...
        actionTimeout: 10 * 1000,
        navigationTimeout: 30 * 1000,
        // ********** Screenshot by step:
        screenshot: 'on',
        video: 'retain-on-failure',
        //When the error message is displayed in the web indicating no ssl and we need to click in "advanced" and continue, playwrigth will do it automatically for us:
        ignoreHttpsErrors: true,
        //When google asks for location, with this it will be automatically select "allow" button:
        permissions: ['geolocation'],
        // ********** To log all details (similar to debug mode)
        trace: 'retain-on-failure',
        viewport :  {width:1280,height:720},
        // ...devices['iPhone 17'],
      }
    }

  ]

,

});

// Para que la constante config se exporte y se pueda usar en todo el proyecto
module.exports = config