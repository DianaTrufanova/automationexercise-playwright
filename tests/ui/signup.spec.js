const { test, expect } = require('../../fixtures/base');

test.describe('Signup', () => {
  test('shows an error when the email is already registered', async ({ loginPage, user }) => {
    // "user" fixture has already created an account with this email via API
    await loginPage.open();
    await loginPage.startSignup('Some Name', user.email);
    await expect(loginPage.signupError).toBeVisible();
  });

  test('registers a new user via UI and is logged in afterwards', async ({ loginPage, signupPage, newUser }) => {
    await loginPage.open();
    await loginPage.startSignup(newUser.name, newUser.email);
    await signupPage.fillAccountInfo(newUser);
    await signupPage.submit();
    await expect(signupPage.accountCreatedTitle).toBeVisible();

    await signupPage.continueAfterSignup();
    await expect(signupPage.loggedInAs).toContainText(newUser.name);
  });
});