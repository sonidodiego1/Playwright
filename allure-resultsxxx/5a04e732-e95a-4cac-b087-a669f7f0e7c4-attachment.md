# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 005-llc.spec.js >> Playwright test level timeout
- Location: tests\005-llc.spec.js:21:1

# Error details

```
TypeError: page.setTimeout is not a function
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test('Playwright special locators', async ({ page }) => {
  4  |     await page.goto("https://www.rahulshettyacademy.com/angularpractice/");
  5  |     await page.getByLabel("Check me out if you Love IceCreams!").click();
  6  |     await page.getByLabel("Employed").check();
  7  |     await page.getByLabel("Gender").selectOption("Female");
  8  |     await page.getByPlaceholder("Password").fill("Diego")
  9  |     await page.getByRole("button",{name: "Submit"}).click();
  10 |     // 5 seconds default timeout for expect assertions
  11 |     expect(await page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
  12 |     // We can override default time for specific test step by indicating: { timeout: 10_000 }
  13 |     expect(await page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({ timeout: 10_000 });
  14 |     await page.getByRole("link",{name: "Shop"}).click();
  15 |     await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();
  16 | 
  17 | 
  18 | });
  19 | 
  20 | 
  21 | test('Playwright test level timeout', async ({ page }) => {
  22 |     // While default timeout for test case is 30 seconds, to any specific test case we can indicate a different timeout
  23 |     test.setTimeout(60000)
  24 |     // default timeout for actions/watis in the page
> 25 |     page.setTimeout(90000)
     |          ^ TypeError: page.setTimeout is not a function
  26 |     const slowExpect = expect.configure({timeout: 9000})
  27 | 
  28 |     await page.goto("https://www.rahulshettyacademy.com/angularpractice/");
  29 |     await page.getByLabel("Check me out if you Love IceCreams!").click();
  30 |     await page.getByLabel("Employed").check();
  31 |     await page.getByLabel("Gender").selectOption("Female");
  32 |     await page.getByPlaceholder("Password").fill("Diego")
  33 |     await page.getByRole("button",{name: "Submit"}).click();
  34 |     // 5 seconds default timeout for expect assertions
  35 |     slowExpect(await page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
  36 |     // We can override default time for specific test step by indicating: { timeout: 10_000 }
  37 |     slowExpect(await page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
  38 |     await page.getByRole("link",{name: "Shop"}).click();
  39 |     await expect(page.locator("h1.my-4")).toHaveText("Shop")
  40 |     await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();
  41 | 
  42 | 
  43 | });
```