const { test, expect, request } = require('@playwright/test');
const {customTest} = require('../utils/fixtures.js');

customTest('Fixtures demo', async ({authenticatedPage, createOrder, testDataForOrder})=>  {

    authenticatedPage.goto("https://www.rahulshettyacademy.com/client");
    await authenticatedPage.locator('button[routerlink="/dashboard/myorders"]').click();
    await authenticatedPage.locator('tbody').waitFor();
    // await authenticatedPage.pause();

    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);

    //Login to application/Create order and verify if the order is created in History page
    
    
});