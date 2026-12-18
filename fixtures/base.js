const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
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

  // creates a user via API before the test and deletes it afterwards
  user: async ({ request }, use) => {
    const userData = buildUser();

    const createResponse = await request.post('/api/createAccount', { form: userData });
    const createBody = JSON.parse(await createResponse.text());
    base.expect(createBody.responseCode).toBe(201);

    await use(userData);

    await request.delete('/api/deleteAccount', {
      form: { email: userData.email, password: userData.password },
    });
  },
});

module.exports = { test, expect: base.expect };