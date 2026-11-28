// In this exercise we changed the fixed variables value for the values in a JSON File
const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
// Next step convert JSON --> String --> Javascript Object
// we put [0] at the end of this line because now the file for data placeorderTestData.json has more than one element and is an array, (as next exercise keeps modifying the data)
// If JSON woulb only be 1 set of values, then no [0] would be required to indicate the position:
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')))[0] ;


test('Client App login', async ({ page }) => {
  const poManager = new POManager(page);
  
  // const username = "test123@automation.com";
  // const password = "!Password1"
  // const productName = 'ZARA COAT 3';
  const products = page.locator(".card-body");
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(dataset.username, dataset.password);
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchProductAddCart(dataset.productName);
  await dashboardPage.navigateToCart();

  const cartPage = poManager.getCartPage();
  await cartPage.VerifyProductIsDisplayed(dataset.productName);
  await cartPage.Checkout();

  const ordersReviewPage = poManager.getOrdersReviewPage();
  await ordersReviewPage.searchCountryAndSelect("ind", "India");
  const orderId = await ordersReviewPage.SubmitAndGetOrderId();
  console.log(orderId);
  await dashboardPage.navigateToOrders();
  const ordersHistoryPage = poManager.getOrdersHistoryPage();
  await ordersHistoryPage.searchOrderAndSelect(orderId);
  expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

});








