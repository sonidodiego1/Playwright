const { test, expect } = require('@playwright/test');



const BASE_URL      = 'https://eventhub.rahulshettyacademy.com'
// ── Credentials ────────────────────────────────────────────────────────────────
const USER_EMAIL    = 'test123@automation.com';// update email and password with your account
const USER_PASSWORD = '!Password1';

// ── Helpers ────────────────────────────────────────────────────────────────────
async function login(page) {
  await page.goto(`${BASE_URL}/login`);

  // Located by placeholder
  await page.getByPlaceholder('you@email.com').fill(USER_EMAIL);

  // Located by label
  await page.getByLabel('Password').fill(USER_PASSWORD);

  // Located by id
  await page.locator('#login-btn').click();

  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}


// ── Test ───────────────────────────────────────────────────────────────────────
test('Section 9, Number 51, task 2. Test 1', async ({ page }) => {

  // ── Step 1: Log in ───────────────────────────────────────────────────────
  await login(page);

  // ── Step 2: Boof first event with 1 ticket (default)
  await page.goto(`${BASE_URL}/events`);
  const eventCards = page.getByTestId('event-card');
  await eventCards.first().getByTestId('book-now-btn').click();
  // Located by label
  await page.getByLabel('Full Name').fill('Test Student');
  // Located by id
  await page.locator('#customer-email').fill('test.student@example.com');
  // Located by placeholder
  await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
  // Located by CSS class
  await page.locator('.confirm-booking-btn').click();

  // ── Step 3: Navigate to booking detail
  await page.getByText('View My Bookings').click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page.getByText('View Details').first().click();
  await expect(page.getByText('Booking Information')).toBeVisible();


  // ── Step 4 — Validate booking ref
  const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
  const eventTitle = await page.locator('h1').innerText();
  expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
  expect(bookingRef[0]).toBe(eventTitle[0]);

  // ── Step 5 — Check refund eligibility
  await page.locator('#check-refund-btn').click();
  await expect(page.locator('span.animate-spin')).toBeVisible()
  await expect(page.locator('span.span.animate-spin')).toBeHidden({ timeout: 6000 });

  // ── Step 6 — Validate result
  await expect(page.locator('#refund-result')).toBeVisible();
  await expect(page.locator('#refund-result')).toContainText('Eligible for refund');
  await expect(page.locator('#refund-result')).toContainText('Single-ticket bookings qualify for a full refund');

});

test('Section 9, Number 51, task 2. Test 2', async ({ page }) => {

  // ── Step 1: Log in ───────────────────────────────────────────────────────
  await login(page);

  // ── Step 2: Boof first event with 1 ticket (default)
  await page.goto(`${BASE_URL}/events`);
  const eventCards = page.getByTestId('event-card');
  await eventCards.first().getByTestId('book-now-btn').click();
  await page.locator('button:has-text("+")').click();
  await page.locator('button:has-text("+")').click();
  // Located by label
  await page.getByLabel('Full Name').fill('Test Student 2');
  // Located by id
  await page.locator('#customer-email').fill('test.student2@example.com');
  // Located by placeholder
  await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
  // Located by CSS class
  await page.locator('.confirm-booking-btn').click();

  // ── Step 3: Navigate to booking detail
  await page.getByText('View My Bookings').click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page.getByText('View Details').first().click();
  await expect(page.getByText('Booking Information')).toBeVisible();


  // ── Step 4 — Validate booking ref
  const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
  const eventTitle = await page.locator('h1').innerText();
  expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
  expect(bookingRef[0]).toBe(eventTitle[0]);

  // ── Step 5 — Check refund eligibility
  await page.locator('#check-refund-btn').click();
  await expect(page.locator('span.animate-spin')).toBeVisible()
  await expect(page.locator('span.span.animate-spin')).toBeHidden({ timeout: 6000 });

  // ── Step 6 — Validate result
  await expect(page.locator('#refund-result')).toBeVisible();
  await expect(page.locator('#refund-result')).toContainText('Not eligible for refund');
  await expect(page.locator('#refund-result')).toContainText('Group bookings (3 tickets) are non-refundable.');

});