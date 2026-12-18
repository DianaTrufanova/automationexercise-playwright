class BasePage {
  constructor(page) {
    this.page = page;
    this.loggedInAs = page.getByText('Logged in as');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  async logout() {
    await this.logoutLink.click();
  }
}

module.exports = { BasePage };