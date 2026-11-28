// Same as previous exercise, but using the login and create API calls from file APIUtils instead of having the code in this same file
const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils')
const loginPayload = { userEmail: "test123@automation.com", userPassword: "!Password1" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
let response;

//Replace login steps in UI with API steps
// test.beforeAll(async () => {

//     // Get login API token
//     const apiContext = await request.newContext();
//     const apiUtils = new APIUtils(apiContext, loginPayload);
//     response = await apiUtils.createOrder(orderPayload);

// });

test('@QW Security test request intercept. Fake the order ID received by backend, and submit to the frontend an invented order ID that does not belong to logged user to check shown message in frontend', async ({ page }) => {

    // await page.addInitScript(value => {
    //     window.localStorage.setItem('token', value);

    // }, response.token);

    
    // **************  All this section with asterisc can be modfied by uncommenting test.beforeAll and addInitScript  **************
    await page.goto('https://www.rahulshettyacademy.com/client') //This will now bypass password screen and go directly to homepage
    await page.locator("#userEmail").fill("test123@automation.com");
    await page.locator("#userPassword").fill("!Password1");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    // **************  All this section with asterisc can be modfied by uncommenting test.beforeAll and addInitScript  **************



    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    // Intercepting response: API response -> {playwright fake response} -> browser render data in frontend
    await page.route("https://www.rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", //asterisc to admit any order ID
        route => route.continue({ url: 'https://www.rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6af0a45192a4341c4c999999' }))

    await page.locator('button:has-text("View")').first().click();
    page.waitForResponse("https://www.rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6af0a45192a4341c4c999999")
    await page.locator("div.email-wrapper p").waitFor();
    //Now this will print this result, as we intercepted the response and sent to the web an invented order ID that does not match to logged customer
    console.log(await page.locator("div.email-wrapper p").textContent());
    await expect(page.locator('div.email-wrapper p')).toHaveText('You are not authorize to view this order');
    //Message in frontend:
    // You are not authorize to view this order

    //Interesting. Also check that in the frontend, in the URL, it will show the real value of clicked order, not the one we faked. 


});