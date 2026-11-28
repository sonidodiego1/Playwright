// Same as previous exercise, but using the login and create API calls from file APIUtils instead of having the code in this same file
const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils')
const loginPayload = { userEmail: "test123@automation.com", userPassword: "!Password1" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
const fakePayloadOrders = { data: [], message: "No Orders" };
// let token;
// let orderId;
let response;

//Replace login steps in UI with API steps
test.beforeAll(async () => {

    // Get login API token
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

});

// test.beforeEach( ()=>{
// });
// Change original UI steps for API steps (login + create order)
test('Fake the information that backend submits for existing orders, and submit to the frontend that there are no orders to verify displayed message', async ({ page }) => {

    // const apiUtils = new APIUtils(apiContext,loginPayload);
    // const orderId = createOrder(orderPayload);

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);

    }, response.token);

    const email = "test123@automation.com"
    await page.goto('https://www.rahulshettyacademy.com/client') //This will now bypass password screen and go directly to homepage

    // Intercepting response: API response -> {playwright fake response} -> browser render data in frontend
    // await page.route("https://www.rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6aa6de3ee7cd69710fd794b6",
    await page.route("https://www.rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", //asterisc to admit any customer ID
        async route => {
            const response = await page.request.fetch(route.request())
            let body = JSON.stringify(fakePayloadOrders);
            await route.fulfill({
                response,
                body,
            })
        })



    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    page.waitForResponse("https://www.rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await page.locator(".mt-4").textContent());
    //Now this will print this result, as we intercepted the response and sent to the web that there are no values with the: fakePayloadOrders = {data:[],message:"No Orders"};
    //This is only working for me when I put the page.pause() and give time to the web to load the no orders message, with no page.pause() the 2 console.log() print the same message: "Loading..."
    // no time to load the expected message
    await page.pause();
    console.log(await page.locator(".mt-4").textContent());
    //Message in frontend:
    // You have No Orders to show at this time. Please Visit Back Us






});

// Verify if order created is showing in history page
// Precondition - create order