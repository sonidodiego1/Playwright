const base = require('@playwright/test');
const { expect } = base;

const LOGIN_URL = 'https://eventhub.rahulshettyacademy.com/login';
const API_BASE_URL = 'https://api.eventhub.rahulshettyacademy.com';

const credentials = {
  email: 'test123@automation.com',
  password: '!Password1',
};

exports.testAssignment = base.test.extend({

  // Task 1: UI login fixture — returns an already-authenticated page
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(LOGIN_URL);
    await page.locator('#email').fill(credentials.email);
    await page.locator('#password').fill(credentials.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByText('Featured Events')).toBeVisible();

    await use(page);
    await context.close();
  },

  // Task 2: API event-creation fixture — returns the created event's data
  createEvent: async ({ playwright }, use) => {
    const apiContext = await playwright.request.newContext({ baseURL: API_BASE_URL });

    // confirmed response shape: { success, token, user: { id, email } }
    const loginRes = await apiContext.post('/api/auth/login', { data: credentials });
    const loginBody = await loginRes.json();
    const token = loginBody.token;

    const futureDate = new Date();
    const setMonth = futureDate.setMonth(futureDate.getMonth() + 6);

    const eventPayload = {
      title: `Automation Test Event ${Date.now()}`,
      description: 'Created by an automated Playwright fixture for testing.',
      category: 'Conference',
      venue: 'Bangalore International Centre',
      city: 'Bangalore',
      eventDate: futureDate.toISOString(), // Genera una fecha ISO válida en el futuro
      price: 1500,
      totalSeats: 500,
      imageUrl: 'https://example.com/images/automation-event.jpg',
    };

    const createRes = await apiContext.post('/api/events', {
      data: eventPayload,
      headers: { Authorization: `Bearer ${token}` },
    });
    const body = await createRes.json();
    console.log("RESPUESTA CREAR EVENTO:", body);
    const event = body.data; // event object is nested under "data"

    await use(event);

    // teardown — clean up the event after the test finishes
    await apiContext.delete(`/api/events/${event.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    await apiContext.dispose();
  },
});

exports.expect = expect;