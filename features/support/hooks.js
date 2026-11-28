const { POManager } = require('../../pageobjects/POManager');
const playwright = require('@playwright/test');
const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber')



// Runs before each scenario
Before(async function () {
    const browser = await playwright.chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    // As we want to share the values of poManager among the different steps, we need to indicate always this. and always refer to it as this.poManager
    this.poManager = new POManager(this.page);
})

// Runs before each step
BeforeStep({ tags: '@foo' }, function () {
  // This hook will be executed before all steps in a scenario with tag @foo
})

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED && this.page) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}-${now.getMilliseconds()}`;

    await this.page.screenshot({ path: `FailedStepScreenshot-${timestamp}.png` });
  }
});


// Runs after each scenario
After(function () {
  // Assuming this.driver is a selenium webdriver
    console.log("I am the after hook")
})