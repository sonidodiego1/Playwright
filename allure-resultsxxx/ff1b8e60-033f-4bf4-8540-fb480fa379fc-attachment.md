# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 003-clientApp.spec.js >> Client App login
- Location: tests\003-clientApp.spec.js:31:1

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('text=Buy Now') to be visible

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - navigation [ref=f1e5]:
    - link "ProtoCommerce" [ref=f1e6] [cursor=pointer]:
      - /url: "#"
    - list [ref=f1e7]:
      - listitem [ref=f1e8]:
        - link "Home" [ref=f1e9] [cursor=pointer]:
          - /url: /angularpractice
      - listitem [ref=f1e10]:
        - link "Shop" [ref=f1e11] [cursor=pointer]:
          - /url: /angularpractice/shop
  - generic [ref=f1e12]:
    - navigation [ref=f1e13]:
      - generic [ref=f1e14]:
        - link "ProtoCommerce Home" [ref=f1e15] [cursor=pointer]:
          - /url: "#"
        - list [ref=f1e17]:
          - listitem [ref=f1e18]:
            - generic [ref=f1e19] [cursor=pointer]:
              - text: Checkout ( 0 )
              - generic [ref=f1e20]: (current)
    - generic [ref=f1e22]:
      - generic [ref=f1e23]:
        - heading "Shop Name" [level=1] [ref=f1e24]
        - generic [ref=f1e25]:
          - link "Category 1" [ref=f1e26] [cursor=pointer]:
            - /url: "#"
          - link "Category 2" [ref=f1e27] [cursor=pointer]:
            - /url: "#"
          - link "Category 3" [ref=f1e28] [cursor=pointer]:
            - /url: "#"
      - generic [ref=f1e29]:
        - generic [ref=f1e30]:
          - list [ref=f1e31]:
            - listitem [ref=f1e32]
            - listitem [ref=f1e33]
            - listitem [ref=f1e34]
          - listbox [ref=f1e35]:
            - img "Second slide" [ref=f1e37]
          - button "Previous" [ref=f1e38] [cursor=pointer]
          - button "Next" [ref=f1e41] [cursor=pointer]
        - generic [ref=f1e44]:
          - generic [ref=f1e46]:
            - link [ref=f1e47] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e48]:
              - heading [level=4] [ref=f1e49]:
                - link "iphone X" [ref=f1e50] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e51]
              - paragraph [ref=f1e52]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e53]:
              - button "Add " [ref=f1e54] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e55]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e57]:
            - link [ref=f1e58] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e59]:
              - heading [level=4] [ref=f1e60]:
                - link "Samsung Note 8" [ref=f1e61] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e62]
              - paragraph [ref=f1e63]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e64]:
              - button "Add " [ref=f1e65] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e66]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e68]:
            - link [ref=f1e69] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e70]:
              - heading [level=4] [ref=f1e71]:
                - link "Nokia Edge" [ref=f1e72] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e73]
              - paragraph [ref=f1e74]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e75]:
              - button "Add " [ref=f1e76] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e77]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e79]:
            - link [ref=f1e80] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e81]:
              - heading [level=4] [ref=f1e82]:
                - link "Blackberry" [ref=f1e83] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e84]
              - paragraph [ref=f1e85]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e86]:
              - button "Add " [ref=f1e87] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e88]: 
              - text: ★ ★ ★ ★ ☆
    - contentinfo [ref=f1e89]:
      - paragraph [ref=f1e91]: Copyright © ProtoCommerce 2018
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
  33  |     const context = await browser.newContext();
  34  |     const page = await context.newPage();
  35  |     const userMail = page.locator('#userEmail');
  36  |     const userPass = page.locator('#userPassword')
  37  |     const login = page.locator('#login')
  38  |     const titles = page.locator('div.col-lg-4 b')
  39  |     const products = page.locator(".card-body")
  40  |     const productName = "ZARA COAT 3"
  41  |     const email = "test123@automation.com"
  42  |     const pass = "!Password1"
  43  | 
  44  |     await page.goto('https://www.rahulshettyacademy.com/client')
  45  | 
  46  |     await userMail.fill(email);
  47  |     await userPass.fill(pass);
  48  |     await login.click();
  49  | 
  50  |     // Wait until page loaded all content (then the list of elements will have been loaded and get can get values with allTextContents)
  51  |     // await page.waitForLoadState('networkidle')
  52  |     // await titles.first().waitFor();
  53  | 
  54  |     // // console.log(await cardTitles.first().textContent())
  55  |     // const allTitles = await titles.allTextContents()
  56  |     // console.log(allTitles)
  57  | 
  58  |     // // Add to cart
  59  |     // const count = await products.count();
  60  |     // for (let i = 0; i < count; ++i) {
  61  |     //     if (await products.nth(i).locator("b").textContent() === productName) {
  62  |     //         await products.nth(i).locator("text= Add To Cart").click();
  63  |     //         break;
  64  |     //     }
  65  |     // }
  66  |     // await page.locator('[routerlink="/dashboard/cart"]').click();
  67  | 
  68  |     // Cart page
> 69  |     await page.locator("text=Buy Now").waitFor();
      |                                        ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  70  |     const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  71  |     expect(bool).toBeTruthy();
  72  |     await page.locator("text=Checkout").click();
  73  | 
  74  |     // Checkout
  75  |     //Simulates user typing slowly, with delay of 150ms in between each letter
  76  |     await page.locator('[placeholder="Select Country"]').pressSequentially("Ind", { delay: 150 })
  77  |     const dropdown = page.locator("section.ta-results")
  78  |     await dropdown.waitFor();
  79  |     const optionsCount = await dropdown.locator("button").count();
  80  |     for (let i = 0; i < optionsCount; ++i) {
  81  |         const text = await dropdown.locator("button").nth(i).textContent();
  82  |         // if(text === " India")
  83  |         if (text.trim() === "India") {
  84  |             await dropdown.locator("button").nth(i).click();
  85  |             break;
  86  |         }
  87  |     }
  88  |     await expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);
  89  |     await page.locator(".action__submit").click();
  90  | 
  91  |     // Thank you page
  92  |     await page.locator('.hero-primary').waitFor();
  93  |     await expect(page.locator('.hero-primary').first()).toHaveText(" Thankyou for the order. ");
  94  |     const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent()
  95  |     console.log(orderId)
  96  |     await page.locator('button[routerlink="/dashboard/myorders"]').click();
  97  | 
  98  |     // Orders
  99  |     await page.locator("tbody").waitFor();
  100 |     const rows = await page.locator('tbody tr');
  101 |     const ordersCount = await rows.count();
  102 |     // console.log(ordersCount)
  103 |     for (let i = 0; i < ordersCount; ++i) {
  104 |         const rowOrderId = await rows.nth(i).locator("th").textContent();
  105 |         console.log(rowOrderId)
  106 |         if (orderId.includes(rowOrderId)) {
  107 |             // if (await orders.nth(i).locator("th").textContent() === orderId) {
  108 |             await rows.nth(i).locator("button").first().click();
  109 |             break;
  110 |         }
  111 |     }
  112 | 
  113 |     // Order details
  114 |     const orderIdDetails = await page.locator("div.col-text").textContent()
  115 |     expect(orderId.includes(orderIdDetails).toBeTruthy)
  116 |     // await pages.pause();
  117 | 
  118 | });
```