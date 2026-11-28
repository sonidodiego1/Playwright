// Same as previous exercise, but using the login and create API calls from file APIUtils instead of having the code in this same file
const { test, expect, request } = require('@playwright/test');
const {APIUtils} = require('../utils/APIUtils')
const loginPayload = {userEmail: "test123@automation.com", userPassword: "!Password1"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
// let token;
// let orderId;
let response;

 //Replace login steps in UI with API steps
test.beforeAll( async ()=>{
   
    // Get login API token
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext,loginPayload);
    response = await apiUtils.createOrder(orderPayload);
    
});

// test.beforeEach( ()=>{
// });
// Change original UI steps for API steps (login + create order)
test('Place the order', async ({ page }) => {

    // const apiUtils = new APIUtils(apiContext,loginPayload);
    // const orderId = createOrder(orderPayload);

    await page.addInitScript(value => {
        window.localStorage.setItem('token',value);
        
    },response.token);

    const email = "test123@automation.com"
    await page.goto('https://www.rahulshettyacademy.com/client') //This will now bypass password screen and go directly to homepage

    await page.locator('button[routerlink="/dashboard/myorders"]').click();

    // Orders
    await page.locator("tbody").waitFor();
    const rows = await page.locator('tbody tr');
    const ordersCount = await rows.count();
    // console.log(ordersCount)
    for (let i = 0; i < ordersCount; ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        console.log(rowOrderId)
        if (response.orderId.includes(rowOrderId)) {
            // if (await orders.nth(i).locator("th").textContent() === orderId) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    // Order details
    const orderIdDetails = await page.locator("div.col-text").textContent()
    await page.pause();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy()
    // await pages.pause();
});

    // Verify if order created is showing in history page
    // Precondition - create order