const {test, expect} = require('@playwright/test');
// const {expect} = require('../playwright.config');

test('Open page validate browser title', async ({page})=>  {
    await page.goto('https://www.elcorreo.com/')
    // get title - assertion
    console.log(await page.title())
    await expect(page).toHaveTitle("EL CORREO - Diario con las últimas noticias, fotos y vídeos de Bizkaia")
});

test('@Web Browser content playwright test', async ({browser})=>  {

    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn')
    const cardTitles = page.locator("div.card-body a");
    
    await page.goto('https://www.rahulshettyacademy.com/loginpagePractise/')
    // get title - assertion
    console.log(await page.title())
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")
    // CSS
    await userName.fill('Name');
    await page.locator('[type="password"]').fill('Learning@830$3mK2');
    await signIn.click();
    // console.log(await page.locator('[style*="block"]').textContent());
    await expect( page.locator('[style*="block"]')).toContainText("Incorrect username/password.")
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    // await page.waitForTimeout(4000);
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
   
});

test('UI controls', async ({page})=>  {
    await page.goto('https://www.rahulshettyacademy.com/loginpagePractise/')
    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const radioUser = page.locator('label.customradio').nth(1);
    const dropdown = page.locator('select.form-control');
    const terms = page.locator('#terms')
    const acceptPopup = page.locator('#okayBtn')
    const cardTitles = page.locator("div.card-body a");
    const documentLink = page.locator('[href*=documents-request]')

    await userName.fill("rahulshettyacademy");
    await page.locator('[type="password"]').fill('Learning@830$3mK2');
    await radioUser.click();
    //2 ways of checking that radiobutton is active
    await expect(radioUser).toBeChecked();
    await expect(await radioUser.isChecked());
    // await page.pause();
    await acceptPopup.click();
    // This is the selector, we can select by value <option value="consult">Consultant</option>
    await dropdown.selectOption('consult')
    // And also we can select by text <option value="consult">Consultant</option>
    // await dropdown.selectOption('Consultant')
    await terms.click();
    await expect(terms).toBeChecked();
    await terms.uncheck();
    expect(await terms.isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute('class','blinkingText')

    
    // console.log(await page.locator("#username").inputValue());
});

test('Child windows handling', async ({browser})=>  {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    await page.goto('https://www.rahulshettyacademy.com/loginpagePractise/')
    const documentLink = page.locator('[href*=documents-request]')
    
    // These 2 next steps should go together:
    const [newPage] = await Promise.all([
    context.waitForEvent('page'),   // listen any new page to open (must be before the step that opens the new tab) in statuses pending, rejected, fullfilled
    documentLink.click(),           // This step opens a new tab in browser
    ])

    const text = await newPage.locator('p.red').textContent();
    const arrayText = text.split('@')
    const email = '@' + arrayText[1].split(" ")[0]
    // console.log(`@${email}`)
    console.log(email)
    // await page.userName.fill(email);
    await page.locator("#username").fill(email);
    
    // console.log(await page.userName.inputValue());
    console.log(await page.locator("#username").inputValue());
    // await page.pause();

});


















// test('@Child windows hadl', async ({browser})=>
//  {
//     const context = await browser.newContext();
//     const page =  await context.newPage();
//     const userName = page.locator('#username');
//     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//     const documentLink = page.locator("[href*='documents-request']");
 
//     const [newPage]=await Promise.all(
//    [
//       context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
//       documentLink.click(),
   
//    ])//new page is opened
   
 
//    const  text = await newPage.locator(".red").textContent();
//     const arrayText = text.split("@")
//     const domain =  arrayText[1].split(" ")[0]
//     //console.log(domain);
//     await page.locator("#username").fill(domain);
//     console.log(await page.locator("#username").inputValue());
 
//  })

