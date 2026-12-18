const { test, expect } = require('../../fixtures/base');

test.describe('Login @smoke', () => {
  test('invalid data shows error message', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('nouser@example.com', 'wrong-password');
    await expect(loginPage.errorMessage).toBeVisible();
  });
});