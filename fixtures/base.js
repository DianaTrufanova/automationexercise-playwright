const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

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
});

module.exports = { test, expect: base.expect };