const { test, expect } = require('@playwright/test');

test('Playwright special locators', async ({ page }) => {
    await page.goto("https://www.rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("Diego")
    await page.getByRole("button",{name: "Submit"}).click();
    // 5 seconds default timeout for expect assertions
    expect(await page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
    // We can override default time for specific test step by indicating: { timeout: 10_000 }
    expect(await page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({ timeout: 10_000 });
    await page.getByRole("link",{name: "Shop"}).click();
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();


});


test('Playwright test level timeout', async ({ page }) => {
    // While default timeout for test case is 30 seconds, to any specific test case we can indicate a different timeout
    page.setDefaultTimeout(90000)
    // default timeout for actions/watis in the page
    // page.setTimeout(90000)
    const slowExpect = expect.configure({timeout: 9000})

    await page.goto("https://www.rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("Diego")
    await page.getByRole("button",{name: "Submit"}).click();
    // 5 seconds default timeout for expect assertions
    slowExpect(await page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
    // We can override default time for specific test step by indicating: { timeout: 10_000 }
    slowExpect(await page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
    await page.getByRole("link",{name: "Shop"}).click();
    await expect(page.locator("h1.my-4")).toHaveText("Shop Name")
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();


});