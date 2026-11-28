const { request } = require('@playwright/test');
const base = require('@playwright/test');
const {APIUtils} = require('./APIUtils')

const loginPayload = {userEmail: "test123@automation.com", userPassword: "!Password1"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};

exports.customTest = base.test.extend({

    authenticatedPage: async ({ browser }, use) => {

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
        await page.waitForLoadState('networkidle')
        // This await use(page) is similar to a return, the value will be sent to authenticatedPage
        await use(page);

        // This code here (if there was) will not execute as this fixture finishes in await page(use)

        //TEAR DOWN
        //This text will only be executed after all the code in the spec.js file has executed, this would be similar to the afterAll() function
        await context.close();
    },

    createOrder: async ({}, use) => {
        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const response = await apiUtils.createOrder(orderPayload);
        // This await use(page) is similar to a return, the value will be sent to authenticatedPage
        await use(response);
        await apiContext.dispose();
    },

    testDataForOrder: {
        productName: 'ADIDAS ORIGINAL'
    },

    loginAndGoToEvents: async ({ browser }, use) => { //Used in feature 016, but it can be removed as feature 017 has the code according to teacher

        const context = await browser.newContext();
        const page = await context.newPage();
        const userMail = page.locator('#email');
        const userPass = page.locator('#password')
        const login = page.locator('#login-btn')
        const email = "test123@automation.com"
        const pass = "!Password1"

        await page.goto('https://eventhub.rahulshettyacademy.com/login')
        await userMail.fill(email);
        await userPass.fill(pass);
        await login.click();
        await page.waitForLoadState('networkidle')
        
        // This await use(page) is similar to a return, the value will be sent to authenticatedPage
        await use(page);

        // This code here (if there was) will not execute as this fixture finishes in await page(use)

        //TEAR DOWN
        //This text will only be executed after all the code in the spec.js file has executed, this would be similar to the afterAll() function
        await context.close();
    },




}

)