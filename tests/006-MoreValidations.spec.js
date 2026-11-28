const { test, expect } = require('@playwright/test')

// To run current file test scenarios in parallel (usually specs would run in parallel, and scenarios inside a spec run in sequence)
// test.describe.configure({mode:'parallel'})
// When we indicate SERIAL scenarios will run in sequence (as it does by default) with a difference: when a scenario fails, 
// next scenarios will not be executed (this is good if we have dependencies)
test.describe.configure({mode:'serial'})

test("Popup validations", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com/")
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.screenshot({ path: 'screenshotDiego0.png' })
    await page.locator('#displayed-text').screenshot({ path: 'screenshotDiego1.png' });
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
    //Screenshot from all page:
    await page.screenshot({ path: 'screenshotDiego2.png' })
    await page.locator('#show-textbox').click();
    await expect(page.locator('#displayed-text')).toBeVisible();


    await page.locator('#confirmbtn').click();
    // Event dialog is displayed. The first argument is the event 'dialog'
    page.on('dialog', dialog => dialog.accept())
    // page.on('dialog',dialog => dialog.dismiss())

    await page.locator('#mousehover').hover();

    const framesPage = page.frameLocator('#courses-iframe')

    // when there are more than 2 elements in the screen but only one is visible, we can choose the visible one:
    await framesPage.locator('li a[href*="lifetime-access"]:visible').click();

    // with this first locator we can get expected value, that is the number of subscribers in a longer string. But we can also get the value by splitting and getting second position: Join 13,522 Happy Subscibers!
    // const textCheck = await framesPage.locator('.text h2 span').textContent();
    const textCheck = await framesPage.locator('.text h2').textContent();
    console.log(textCheck.split("")[1]);



});

test("@Web Visual inspection", async ({ page }) => {
    await page.goto("https://www.elcorreo.com");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
    // Reference snapshot is stored in /tests/006-MoreValidations.spec.js-snapshots
});