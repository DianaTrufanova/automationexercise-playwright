const { test, expect } = require('../../fixtures/base');

test.describe('Login @smoke', () => {
  test('logs in with valid credentials', async ({ loginPage, user }) => {
    // "user" fixture creates the account via API before the test
    await loginPage.open();
    await loginPage.login(user.email, user.password);
    await expect(loginPage.loggedInAs).toContainText(user.name);
  });

  test('logout redirects to the login page', async ({ loginPage, user, page }) => {
    await loginPage.open();
    await loginPage.login(user.email, user.password);
    await loginPage.logout();
    await expect(page).toHaveURL(/\/login/);
  });

  test('shows an error for a wrong password', async ({ loginPage, user }) => {
    await loginPage.open();
    await loginPage.login(user.email, 'wrong-password');
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('shows an error for a non-existent user', async ({ loginPage }) => {
    // no "user" fixture here, so no account is created
    await loginPage.open();
    await loginPage.login('nouser@example.com', 'wrong-password');
    await expect(loginPage.errorMessage).toBeVisible();
  });
});