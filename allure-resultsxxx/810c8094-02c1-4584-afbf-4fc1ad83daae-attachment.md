# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 008-task51-2.spec.js >> Section 9, Number 51, task 2. Test 2
- Location: tests\008-task51-2.spec.js:71:1

# Error details

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('button:has-text("+")')
    - locator resolved to <button disabled type="button" class="w-9 h-9 rounded-lg border border-gray-300 flex items-center justify-center text-lg font-bold hover:bg-gray-100 transition-colors disabled:opacity-40">+</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    18 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e4]:
      - link "EventHub" [ref=f1e5] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e10]:
        - link "Home" [ref=f1e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=f1e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=f1e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=f1e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=f1e16] [cursor=pointer]
        - generic [ref=f1e19]:
          - generic "test123@automation.com" [ref=f1e20]
          - button "Logout" [ref=f1e21] [cursor=pointer]
  - main [ref=f1e22]:
    - generic [ref=f1e23]:
      - navigation [ref=f1e24]:
        - link "Events" [ref=f1e25] [cursor=pointer]:
          - /url: /events
        - generic [ref=f1e26]: /
        - generic [ref=f1e27]: Dilli Diwali Mela
      - generic [ref=f1e28]:
        - generic [ref=f1e29]:
          - img "Dilli Diwali Mela" [ref=f1e31]
          - generic [ref=f1e32]:
            - generic [ref=f1e33]:
              - generic [ref=f1e34]: Festival
              - generic [ref=f1e35]: Featured
            - heading "Dilli Diwali Mela" [level=1] [ref=f1e36]
            - generic [ref=f1e37]: This is a featured event — always available for practice
            - generic [ref=f1e40]:
              - generic [ref=f1e41]:
                - generic [ref=f1e42]: 📅
                - generic [ref=f1e43]:
                  - paragraph [ref=f1e44]: Date
                  - paragraph [ref=f1e45]: Tuesday, 20 October
              - generic [ref=f1e46]:
                - generic [ref=f1e47]: 🕐
                - generic [ref=f1e48]:
                  - paragraph [ref=f1e49]: Time
                  - paragraph [ref=f1e50]: 07:00 pm
              - generic [ref=f1e51]:
                - generic [ref=f1e52]: 📍
                - generic [ref=f1e53]:
                  - paragraph [ref=f1e54]: Venue
                  - paragraph [ref=f1e55]: Pragati Maidan Exhibition Grounds
              - generic [ref=f1e56]:
                - generic [ref=f1e57]: 🌆
                - generic [ref=f1e58]:
                  - paragraph [ref=f1e59]: City
                  - paragraph [ref=f1e60]: Delhi
              - generic [ref=f1e61]:
                - generic [ref=f1e62]: 🎫
                - generic [ref=f1e63]:
                  - paragraph [ref=f1e64]: Available
                  - paragraph [ref=f1e65]: 2 / 10000 seats
              - generic [ref=f1e66]:
                - generic [ref=f1e67]: 💰
                - generic [ref=f1e68]:
                  - paragraph [ref=f1e69]: Price per ticket
                  - paragraph [ref=f1e70]: $300
            - generic [ref=f1e71]:
              - heading "About this event" [level=2] [ref=f1e72]
              - paragraph [ref=f1e73]: Celebrate the Festival of Lights at the grandest Diwali Mela in North India. Enjoy 200+ stalls of artisanal crafts, street food, folk performances, fireworks, and cultural showcases spanning three vibrant evenings.
        - generic [ref=f1e75]:
          - generic [ref=f1e76]:
            - heading "Book Tickets" [level=2] [ref=f1e77]
            - generic [ref=f1e78]: $300
          - paragraph [ref=f1e79]: per ticket
          - generic [ref=f1e80]:
            - generic [ref=f1e81]:
              - generic [ref=f1e82]: Tickets
              - generic [ref=f1e83]:
                - button "−" [ref=f1e84] [cursor=pointer]
                - generic [ref=f1e85]: "2"
                - button "+" [disabled] [ref=f1e86]
                - generic [ref=f1e87]: (max 2)
            - generic [ref=f1e88]:
              - generic [ref=f1e89]: Full Name*
              - textbox "Full Name*" [ref=f1e90]:
                - /placeholder: Your full name
            - generic [ref=f1e91]:
              - generic [ref=f1e92]: Email*
              - textbox "Email*" [ref=f1e93]:
                - /placeholder: you@email.com
            - generic [ref=f1e94]:
              - generic [ref=f1e95]: Phone Number*
              - textbox "Phone Number*" [ref=f1e96]:
                - /placeholder: +91 98765 43210
            - generic [ref=f1e97]:
              - generic [ref=f1e98]:
                - generic [ref=f1e99]: $300 × 2 tickets
                - generic [ref=f1e100]: $600
              - generic [ref=f1e101]:
                - generic [ref=f1e102]: Total
                - generic [ref=f1e103]: $600
            - button "Confirm Booking" [ref=f1e104] [cursor=pointer]
  - contentinfo [ref=f1e105]:
    - generic [ref=f1e106]:
      - generic [ref=f1e107]:
        - generic [ref=f1e108]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e109]
          - paragraph [ref=f1e110]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e111]:
          - heading "Popular Courses" [level=3] [ref=f1e112]
          - list [ref=f1e113]:
            - listitem [ref=f1e114]:
              - link "Selenium WebDriver with Java" [ref=f1e115] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e116]:
              - link "Playwright with JavaScript" [ref=f1e117] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e118]:
              - link "RestAssured API Testing" [ref=f1e119] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e120]:
              - link "Cypress End-to-End Testing" [ref=f1e121] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e122]:
              - link "Appium Mobile Testing" [ref=f1e123] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=f1e124]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e125]
          - paragraph [ref=f1e126]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e127] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=f1e128]:
          - heading "EventHub Practice App" [level=3] [ref=f1e129]
          - list [ref=f1e130]:
            - listitem [ref=f1e131]:
              - link "Browse Events" [ref=f1e132] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e133]:
              - link "My Bookings" [ref=f1e134] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e135]:
              - link "Manage Events" [ref=f1e136] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e137]:
              - link "API Documentation" [ref=f1e138] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e139]:
        - paragraph [ref=f1e140]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e141]:
          - link "rahulshettyacademy.com →" [ref=f1e142] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=f1e143] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=f1e144]
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | 
  4   | 
  5   | const BASE_URL      = 'https://eventhub.rahulshettyacademy.com'
  6   | // ── Credentials ────────────────────────────────────────────────────────────────
  7   | const USER_EMAIL    = 'test123@automation.com';// update email and password with your account
  8   | const USER_PASSWORD = '!Password1';
  9   | 
  10  | // ── Helpers ────────────────────────────────────────────────────────────────────
  11  | async function login(page) {
  12  |   await page.goto(`${BASE_URL}/login`);
  13  | 
  14  |   // Located by placeholder
  15  |   await page.getByPlaceholder('you@email.com').fill(USER_EMAIL);
  16  | 
  17  |   // Located by label
  18  |   await page.getByLabel('Password').fill(USER_PASSWORD);
  19  | 
  20  |   // Located by id
  21  |   await page.locator('#login-btn').click();
  22  | 
  23  |   await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
  24  | }
  25  | 
  26  | 
  27  | // ── Test ───────────────────────────────────────────────────────────────────────
  28  | test('Section 9, Number 51, task 2. Test 1', async ({ page }) => {
  29  | 
  30  |   // ── Step 1: Log in ───────────────────────────────────────────────────────
  31  |   await login(page);
  32  | 
  33  |   // ── Step 2: Boof first event with 1 ticket (default)
  34  |   await page.goto(`${BASE_URL}/events`);
  35  |   const eventCards = page.getByTestId('event-card');
  36  |   await eventCards.first().getByTestId('book-now-btn').click();
  37  |   // Located by label
  38  |   await page.getByLabel('Full Name').fill('Test Student');
  39  |   // Located by id
  40  |   await page.locator('#customer-email').fill('test.student@example.com');
  41  |   // Located by placeholder
  42  |   await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
  43  |   // Located by CSS class
  44  |   await page.locator('.confirm-booking-btn').click();
  45  | 
  46  |   // ── Step 3: Navigate to booking detail
  47  |   await page.getByText('View My Bookings').click();
  48  |   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  49  |   await page.getByText('View Details').first().click();
  50  |   await expect(page.getByText('Booking Information')).toBeVisible();
  51  | 
  52  | 
  53  |   // ── Step 4 — Validate booking ref
  54  |   const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
  55  |   const eventTitle = await page.locator('h1').innerText();
  56  |   expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
  57  |   expect(bookingRef[0]).toBe(eventTitle[0]);
  58  | 
  59  |   // ── Step 5 — Check refund eligibility
  60  |   await page.locator('#check-refund-btn').click();
  61  |   await expect(page.locator('span.animate-spin')).toBeVisible()
  62  |   await expect(page.locator('span.span.animate-spin')).toBeHidden({ timeout: 6000 });
  63  | 
  64  |   // ── Step 6 — Validate result
  65  |   await expect(page.locator('#refund-result')).toBeVisible();
  66  |   await expect(page.locator('#refund-result')).toContainText('Eligible for refund');
  67  |   await expect(page.locator('#refund-result')).toContainText('Single-ticket bookings qualify for a full refund');
  68  | 
  69  | });
  70  | 
  71  | test('Section 9, Number 51, task 2. Test 2', async ({ page }) => {
  72  | 
  73  |   // ── Step 1: Log in ───────────────────────────────────────────────────────
  74  |   await login(page);
  75  | 
  76  |   // ── Step 2: Boof first event with 1 ticket (default)
  77  |   await page.goto(`${BASE_URL}/events`);
  78  |   const eventCards = page.getByTestId('event-card');
  79  |   await eventCards.first().getByTestId('book-now-btn').click();
  80  |   await page.locator('button:has-text("+")').click();
> 81  |   await page.locator('button:has-text("+")').click();
      |                                              ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
  82  |   // Located by label
  83  |   await page.getByLabel('Full Name').fill('Test Student 2');
  84  |   // Located by id
  85  |   await page.locator('#customer-email').fill('test.student2@example.com');
  86  |   // Located by placeholder
  87  |   await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
  88  |   // Located by CSS class
  89  |   await page.locator('.confirm-booking-btn').click();
  90  | 
  91  |   // ── Step 3: Navigate to booking detail
  92  |   await page.getByText('View My Bookings').click();
  93  |   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  94  |   await page.getByText('View Details').first().click();
  95  |   await expect(page.getByText('Booking Information')).toBeVisible();
  96  | 
  97  | 
  98  |   // ── Step 4 — Validate booking ref
  99  |   const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
  100 |   const eventTitle = await page.locator('h1').innerText();
  101 |   expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
  102 |   expect(bookingRef[0]).toBe(eventTitle[0]);
  103 | 
  104 |   // ── Step 5 — Check refund eligibility
  105 |   await page.locator('#check-refund-btn').click();
  106 |   await expect(page.locator('span.animate-spin')).toBeVisible()
  107 |   await expect(page.locator('span.span.animate-spin')).toBeHidden({ timeout: 6000 });
  108 | 
  109 |   // ── Step 6 — Validate result
  110 |   await expect(page.locator('#refund-result')).toBeVisible();
  111 |   await expect(page.locator('#refund-result')).toContainText('Not eligible for refund');
  112 |   await expect(page.locator('#refund-result')).toContainText('Group bookings (3 tickets) are non-refundable.');
  113 | 
  114 | });
```