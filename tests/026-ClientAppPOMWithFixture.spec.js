// Section 17 video 94.
// In this exercise we changed the fixed variables value for the values in a JSON File, they are in an array, then we'll execute the scenario several times
// This scenario executes 2 times the same data, why? while const data of dataset runs 2 times because we have 2 sets of data in placeorderTestData, the test data used is both times the same, because we are
//Using the data from test-base fixture, that is only 1
const { test, expect } = require('@playwright/test');
// With this line we will import the costomtest that is in one of our fixtures and extends the original test, check file is test-base.
const {customtest} = require('../utils/test-base')
const { POManager } = require('../pageobjects/POManager');
// Next step convert JSON --> String --> Javascript Object
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));
// console.log(dataset)
for (const data of dataset) {

  // test(`Client App login with array ${data.username}`, async ({ page }) => {
  //   const poManager = new POManager(page);

  //   // const username = "test123@automation.com";
  //   // const password = "!Password1"
  //   // const productName = 'ZARA COAT 3';
  //   const products = page.locator(".card-body");
  //   const loginPage = poManager.getLoginPage();
  //   await loginPage.goTo();
  //   await loginPage.validLogin(data.username, data.password);
  //   const dashboardPage = poManager.getDashboardPage();
  //   await dashboardPage.searchProductAddCart(data.productName);
  //   await dashboardPage.navigateToCart();

  //   const cartPage = poManager.getCartPage();
  //   await cartPage.VerifyProductIsDisplayed(data.productName);
  //   await cartPage.Checkout();

  //   const ordersReviewPage = poManager.getOrdersReviewPage();
  //   await ordersReviewPage.searchCountryAndSelect("ind", "India");
  //   const orderId = await ordersReviewPage.SubmitAndGetOrderId();
  //   console.log(orderId);
  //   await dashboardPage.navigateToOrders();
  //   const ordersHistoryPage = poManager.getOrdersHistoryPage();
  //   await ordersHistoryPage.searchOrderAndSelect(orderId);
  //   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

  // });

    customtest(`Client App login with fixture ${data.username}`, async ({ page, testDataForOrder }) => {
    const poManager = new POManager(page);

    // const username = "test123@automation.com";
    // const password = "!Password1"
    // const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();

  });
  

}