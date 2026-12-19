const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { buildUser } = require('../utils/userFactory');

const test = base.test.extend({
  page: async ({ page }, use) => {
    await page.route(
      /googleads|doubleclick|googlesyndication|adservice/,
      (route) => route.abort()
    );
    await use(page);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
   
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
    
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  // creates a user via API (with retries) and deletes it after the test
  user: async ({ request }, use) => {
    const userData = buildUser();

    let body;
    for (let attempt = 1; attempt <= 3; attempt++) {
      const response = await request.post('/api/createAccount', { form: userData });
      const text = await response.text();
      try {
        body = JSON.parse(text);
        if (body.responseCode === 201) break;
      } catch {
        // empty or non-JSON response (e.g. HTML error page)
      }
      console.log(
        `createAccount attempt ${attempt} failed: HTTP ${response.status()}, body: "${text.slice(0, 150)}"`
      );
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
    base.expect(body?.responseCode, 'user was not created via API').toBe(201);

    await use(userData);

    await request.delete('/api/deleteAccount', {
      form: { email: userData.email, password: userData.password },
    });
  },

  // data for a user that the TEST registers via UI; account is deleted afterwards
  newUser: async ({ request }, use) => {
    const userData = buildUser();

    await use(userData);

    await request.delete('/api/deleteAccount', {
      form: { email: userData.email, password: userData.password },
    });
  },
});


module.exports = { test, expect: base.expect };