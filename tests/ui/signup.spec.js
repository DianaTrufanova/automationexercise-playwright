const { test, expect } = require('../../fixtures/base');

test.describe('Signup', () => {
  test('shows an error when the email is already registered', async ({ loginPage, user }) => {
    // "user" fixture has already created an account with this email via API
    await loginPage.open();
    await loginPage.startSignup('Some Name', user.email);
    await expect(loginPage.signupError).toBeVisible();
  });
});