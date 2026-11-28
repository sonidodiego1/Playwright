# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 004-clientAppOtherWay.spec.js >> Client App login
- Location: tests\004-clientAppOtherWay.spec.js:31:1

# Error details

```
TimeoutError: locator.fill: Timeout 10000ms exceeded.
Call log:
  - waiting for getByPlaceholder('userName@example.com')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic: Ecom
      - generic [ref=e9]:
        - link " dummywebsite@rahulshettyacademy.com" [ref=e11] [cursor=pointer]:
          - /url: emailto:dummywebsite@rahulshettyacademy.com
          - generic [ref=e12]: 
          - text: dummywebsite@rahulshettyacademy.com
        - generic [ref=e13]:
          - link "" [ref=e14] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e16] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e18] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e20] [cursor=pointer]:
            - /url: "#"
  - generic [ref=e22]:
    - generic [ref=e23]:
      - heading "We Make Your Shopping Simple" [level=3]
      - heading [level=1] [ref=e24]:
        - text: Practice Website for
        - emphasis [ref=e25]: Rahul Shetty Academy
        - text: Students
      - link "Register" [ref=e26] [cursor=pointer]:
        - /url: "#/auth/register"
    - generic [ref=e28]:
      - paragraph [ref=e29]:
        - generic [ref=e30]: Register to sign in with your personal account
      - generic [ref=e31]:
        - heading "Log in" [level=1] [ref=e32]
        - generic [ref=e33]:
          - generic [ref=e34]:
            - generic [ref=e35]: Email
            - textbox "email@example.com" [ref=e36]
          - generic [ref=e37]:
            - generic [ref=e38]: Password
            - textbox "enter your passsword" [ref=e39]
          - button "Login" [ref=e40] [cursor=pointer]
        - link "Forgot password?" [ref=e41] [cursor=pointer]:
          - /url: "#/auth/password-new"
        - paragraph [ref=e42] [cursor=pointer]: Don't have an account? Register here
  - generic [ref=e43]:
    - heading "Why People Choose Us?" [level=1] [ref=e46]
    - generic [ref=e47]:
      - generic [ref=e48]:
        - generic [ref=e49]: 
        - generic [ref=e51]:
          - heading "3546540" [level=1]
          - paragraph [ref=e52]: Successfull Orders
      - generic [ref=e53]:
        - generic [ref=e54]: 
        - generic [ref=e56]:
          - heading "37653" [level=1]
          - paragraph [ref=e57]: Customers
      - generic [ref=e58]:
        - generic [ref=e59]: 
        - generic [ref=e61]:
          - heading "3243" [level=1]
          - paragraph [ref=e62]: Sellers
    - generic [ref=e63]:
      - generic [ref=e64]:
        - generic [ref=e65]: 
        - generic [ref=e67]:
          - heading "4500+" [level=1]
          - paragraph [ref=e68]: Daily Orders
      - generic [ref=e69]:
        - generic [ref=e70]: 
        - generic [ref=e72]:
          - heading "500+" [level=1]
          - paragraph [ref=e73]: Daily New Customer Joining
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | 
  4   | 
  5   | // test('Client App login', async ({browser})=>  {
  6   | 
  7   | //     const context = await browser.newContext();
  8   | //     const page = await context.newPage();
  9   | //     const userMail = page.locator('#userEmail');
  10  | //     const userPass = page.locator('#userPassword')
  11  | //     const login = page.locator('#login')
  12  | //     const cardTitles = page.locator('div.col-lg-4 b')
  13  | 
  14  | //     await page.goto('https://www.rahulshettyacademy.com/client')
  15  | 
  16  | //     await userMail.fill('test123@automation.com');
  17  | //     await userPass.fill('!Password1');
  18  | //     await login.click();
  19  | 
  20  | //     // Wait until page loaded all content (then the list of elements will have been loaded and get can get values with allTextContents)
  21  | //     // await page.waitForLoadState('networkidle')
  22  | //     await cardTitles.first().waitFor();
  23  | 
  24  | //     // console.log(await cardTitles.first().textContent())
  25  | //     const allTitles = await cardTitles.allTextContents()
  26  | //     console.log(allTitles)
  27  | 
  28  | // });
  29  | 
  30  | 
  31  | test('Client App login', async ({ browser }) => {
  32  | 
  33  |     // Some of these locators are commented because in the training he explains another way of mapping them 
  34  |     // (in my opinion worst than commented ones):
  35  |     const context = await browser.newContext();
  36  |     const page = await context.newPage();
  37  |     // const userMail = page.locator('#userEmail');
  38  |     const userMail = page.getByPlaceholder('userName@example.com');
  39  |     // const userPass = page.locator('#userPassword')
  40  |     const userPass = page.getByPlaceholder('enter your passwordsword')
  41  |     // const login = page.locator('#login')
  42  |     const login = page.getByRole('button', { name: "Login" })
  43  |     const titles = page.locator('div.col-lg-4 b')
  44  |     const products = page.locator(".card-body")
  45  |     const productName = "ZARA COAT 3"
  46  |     const userName = "test123@automation.com"
  47  |     const password = "!Password1"
  48  | 
  49  |     await page.goto('https://www.rahulshettyacademy.com/client')
  50  | 
> 51  |     await userMail.fill(userName);
      |                    ^ TimeoutError: locator.fill: Timeout 10000ms exceeded.
  52  |     await userPass.fill(password);
  53  |     await login.click();
  54  | 
  55  |     // Wait until page loaded all content (then the list of elements will have been loaded and get can get values with allTextContents)
  56  |     // await page.waitForLoadState('networkidle')
  57  |     await titles.first().waitFor();
  58  | 
  59  |     // console.log(await cardTitles.first().textContent())
  60  |     const allTitles = await titles.allTextContents()
  61  |     console.log(allTitles)
  62  | 
  63  |     // Add to cart
  64  |     // const count = await products.count();
  65  |     // for (let i = 0; i < count; ++i) {
  66  |     //     if (await products.nth(i).locator("b").textContent() === productName) {
  67  |     //         await products.nth(i).locator("text= Add To Cart").click();
  68  |     //         break;
  69  |     //     }
  70  |     // }
  71  |     await products.filter({ hasText: productName }).getByRole('button', { name: "Add To Cart" }).click();
  72  |     // await page.locator('[routerlink="/dashboard/cart"]').click();
  73  |     await page.getByRole("listitem").getByRole('button', { name: "Cart" }).click();
  74  | 
  75  |     // Cart page
  76  |     // await page.locator("text=Buy Now").waitFor();
  77  |     await page.locator("text=My Cart").waitFor();
  78  |     // const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  79  |     // expect(bool).toBeTruthy();
  80  |     await page.getByText(productName).isVisible();
  81  |     await page.locator("text=Checkout").click();
  82  | 
  83  |     // Checkout
  84  |     //Simulates user typing slowly, with delay of 150ms in between each letter
  85  |     await page.locator('[placeholder="Select Country"]').pressSequentially("Ind", { delay: 150 })
  86  |     // const dropdown = page.locator("section.ta-results")
  87  |     // await dropdown.waitFor();
  88  |     // const optionsCount = await dropdown.locator("button").count();
  89  |     // for (let i = 0; i < optionsCount; ++i) {
  90  |     //     const text = await dropdown.locator("button").nth(i).textContent();
  91  |     //     // if(text === " India")
  92  |     //     if(text.trim() === "India")
  93  |     //     {
  94  |     //         await dropdown.locator("button").nth(i).click();
  95  |     //         break;
  96  |     //     }
  97  |     // }
  98  |     await page.getByRole('button', { name: "India" }).nth(1).click();
  99  |     // await expect(page.locator('.user__name [type="text"]').first()).toHaveText(userName);
  100 |     // await page.locator(".action__submit").click();
  101 |     await page.getByText("PLACE ORDER").click();
  102 | 
  103 |     // Thank you page
  104 |     await page.locator('.hero-primary').waitFor();
  105 |     // await expect(page.locator('.hero-primary').first()).toHaveText(" Thankyou for the order. ");
  106 |     await expect(page.getByText(" Thankyou for the order. "));
  107 |     const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent()
  108 |     console.log(orderId)
  109 |     await page.locator('button[routerlink="/dashboard/myorders"]').click();
  110 | 
  111 |     // Orders
  112 |     await page.locator("tbody").waitFor();
  113 |     const rows = await page.locator('tbody tr');
  114 |     const ordersCount = await rows.count();
  115 |     // console.log(ordersCount)
  116 |     for (let i = 0; i < ordersCount; ++i) {
  117 |         const rowOrderId = await rows.nth(i).locator("th").textContent();
  118 |         console.log(rowOrderId)
  119 |         if (orderId.includes(rowOrderId)) {
  120 |             // if (await orders.nth(i).locator("th").textContent() === orderId) {
  121 |             await rows.nth(i).locator("button").first().click();
  122 |             break;
  123 |         }
  124 |     }
  125 | 
  126 |     // Order details
  127 |     const orderIdDetails = await page.locator("div.col-text").textContent()
  128 |     expect(orderId.includes(orderIdDetails).toBeTruthy)
  129 |     // await page.pause();
  130 | 
  131 | });
```