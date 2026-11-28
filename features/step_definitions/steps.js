const { Given, When, Then } = require('@cucumber/cucumber')
const { expect } = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');
const playwright = require('@playwright/test');


Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {

    const products = this.page.locator(".card-body");
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username, password);
});


When('Add {string} to Cart', { timeout: 100 * 1000 }, async function (productName) {
    // As we want to share the values of dashboardPage among the different steps, we need to indicate always this. and always refer to it as this.dashboardPage
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();
});


Then('Verify {string} is displayed in the cart', { timeout: 100 * 1000 }, async function (productName) {
    // in this case cartPage we do not refer with this. because this is in the only step in which we use it, we are not sharing the value with any other step, then we do not need this.
    cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});


When('Enter valid details and Place the order', { timeout: 100 * 1000 }, async function () {
    // in this case ordersReviewPage we do not refer with this. because this is in the only step in which we use it, we are not sharing the value with any other step, then we do not need this.
    ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});


Then('Verify order is present in order history', { timeout: 100 * 1000 }, async function () {
    await this.dashboardPage.navigateToOrders();
    this.ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await this.ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await this.ordersHistoryPage.getOrderId())).toBeTruthy();
});


Given('a login to Ecommerce2222 application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    
    const userName = this.page.locator('#username');
    const signIn = this.page.locator('#signInBtn')
    await this.page.goto('https://www.rahulshettyacademy.com/loginpagePractise/')
    await userName.fill(username);
    await this.page.locator('[type="password"]').fill(password);
    await signIn.click();
    // console.log(await page.locator('[style*="block"]').textContent());
   
});

Then('Verify error message is displayed', { timeout: 100 * 1000 }, async function () {
    console.log(await this.page.locator('[style*="block"]').textContent());
    await expect(this.page.locator('[style*="block"]')).toContainText("Incorrect username/password.")
});


