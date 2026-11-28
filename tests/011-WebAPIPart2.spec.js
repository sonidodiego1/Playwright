// In this spec we login with the beforeAll and store page details once logged, later we will use it not to login again and save those steps/time

const { test, expect } = require('@playwright/test');

let webContext;

test.beforeAll(async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userMail = page.locator('#userEmail');
    const userPass = page.locator('#userPassword')
    const login = page.locator('#login')
    const email = "test123@automation.com"
    const pass = "!Password1"

    await page.goto('https://www.rahulshettyacademy.com/client')
    await userMail.fill(email);
    await userPass.fill(pass);
    await login.click();

    // Store the context of current browser tab, like cookies, etc
    const titles = page.locator('div.col-lg-4 b')
    await titles.first().waitFor();
    await context.storageState({path: 'state.json'})
    webContext = await browser.newContext({storageState: 'state.json'})

})


test('Client App login', async () => {
    
    // Some of these locators are commented because in the training he explains another way of mapping them 
    // (in my opinion worst than commented ones):
   const page = await webContext.newPage();
   await page.goto('https://www.rahulshettyacademy.com/client')

    const titles = page.locator('div.col-lg-4 b')
    const products = page.locator(".card-body")
    const productName = "ZARA COAT 3"




    // Wait until page loaded all content (then the list of elements will have been loaded and get can get values with allTextContents)
    // await page.waitForLoadState('networkidle')
    await titles.first().waitFor();

    // console.log(await cardTitles.first().textContent())
    const allTitles = await titles.allTextContents()
    console.log(allTitles)

    // Add to cart
    // const count = await products.count();
    // for (let i = 0; i < count; ++i) {
    //     if (await products.nth(i).locator("b").textContent() === productName) {
    //         await products.nth(i).locator("text= Add To Cart").click();
    //         break;
    //     }
    // }
    await products.filter({hasText:productName}).getByRole('button',{name: "Add To Cart"}).click();
    // await page.locator('[routerlink="/dashboard/cart"]').click();
    await page.getByRole("listitem").getByRole('button',{name: "Cart"}).click();

    // Cart page
    // await page.locator("text=Buy Now").waitFor();
    await page.locator("text=My Cart").waitFor();
    // const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    // expect(bool).toBeTruthy();
    await page.getByText(productName).isVisible();
    await page.locator("text=Checkout").click();

    // Checkout
    //Simulates user typing slowly, with delay of 150ms in between each letter
    await page.locator('[placeholder="Select Country"]').pressSequentially("Ind",{ delay: 150 })
    // const dropdown = page.locator("section.ta-results")
    // await dropdown.waitFor();
    // const optionsCount = await dropdown.locator("button").count();
    // for (let i = 0; i < optionsCount; ++i) {
    //     const text = await dropdown.locator("button").nth(i).textContent();
    //     // if(text === " India")
    //     if(text.trim() === "India")
    //     {
    //         await dropdown.locator("button").nth(i).click();
    //         break;
    //     }
    // }
    await page.getByRole('button',{name: "India"}).nth(1).click();
    // await expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);
    // await page.locator(".action__submit").click();
    await page.getByText("PLACE ORDER").click();

    // Thank you page
    await page.locator('.hero-primary').waitFor();
    // await expect(page.locator('.hero-primary').first()).toHaveText(" Thankyou for the order. ");
    await expect(page.getByText(" Thankyou for the order. "));
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent()
    console.log(orderId)  
    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    
    // Orders
    await page.locator("tbody").waitFor();
    const rows =  await page.locator('tbody tr');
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
    // await page.pause();

});


test('Test 2', async () => {
    
    // Some of these locators are commented because in the training he explains another way of mapping them 
    // (in my opinion worst than commented ones):
   const page = await webContext.newPage();
   await page.goto('https://www.rahulshettyacademy.com/client')

    const titles = page.locator('div.col-lg-4 b')
    const products = page.locator(".card-body")
    const productName = "ZARA COAT 3"




    // Wait until page loaded all content (then the list of elements will have been loaded and get can get values with allTextContents)
    // await page.waitForLoadState('networkidle')
    await titles.first().waitFor();

    const allTitles = await titles.allTextContents()
    console.log(allTitles)

});