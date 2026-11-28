const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager')

test('@Web Client App login', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();


    const productName = "ZARA COAT 3"
    const email = "test123@automation.com"
    const pass = "!Password1"


    // Wait until page loaded all content (then the list of elements will have been loaded and get can get values with allTextContents)
    // await page.waitForLoadState('networkidle')
    await loginPage.goTo()
    await loginPage.validLogin(email, pass)
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();

    // Cart page
    await page.locator("text=Buy Now").waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();

    // Checkout
    //Simulates user typing slowly, with delay of 150ms in between each letter
    await page.locator('[placeholder="Select Country"]').pressSequentially("Ind", { delay: 150 })
    const dropdown = page.locator("section.ta-results")
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        // if(text === " India")
        if (text.trim() === "India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    await expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);
    await page.locator(".action__submit").click();

    // Thank you page
    await page.locator('.hero-primary').waitFor();
    await expect(page.locator('.hero-primary').first()).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent()
    console.log(orderId)
    await page.locator('button[routerlink="/dashboard/myorders"]').click();

    // Orders
    await page.locator("tbody").waitFor();
    const rows = await page.locator('tbody tr');
    const ordersCount = await rows.count();
    // console.log(ordersCount)
    for (let i = 0; i < ordersCount; ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        console.log(rowOrderId)
        if (orderId.includes(rowOrderId)) {
            // if (await orders.nth(i).locator("th").textContent() === orderId) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    // Order details
    const orderIdDetails = await page.locator("div.col-text").textContent()
    expect(orderId.includes(orderIdDetails).toBeTruthy)
    // await pages.pause();

});