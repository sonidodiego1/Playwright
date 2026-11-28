const {test, expect} = require('@playwright/test');
// const {expect} = require('../playwright.config');

test('Remove CSS style and images from the loaded page', async ({browser})=>  {

    const context = await browser.newContext();
    const page = await context.newPage();

    //This regular expression represents any URL, all css elements
    page.route('**/*.css',route => route.abort());
    //All images
    page.route('**/*.{jpg,png,jpeg}',route => route.abort());


    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn')
    const cardTitles = page.locator("div.card-body a");
    
    await page.on('request',request=> console.log(request.url()))
    await page.on('response',response=> console.log(response.url(), response.status()))

    await page.goto('https://www.rahulshettyacademy.com/loginpagePractise/')
    await userName.fill("rahulshettyacademy");
    await page.locator('[type="password"]').fill('Learning@830$3mK2');
    await signIn.click();
    // await page.pause();
   
});
