const { BasePage } = require('./BasePage');

class SignupPage extends BasePage {
  constructor(page) {
    super(page);
    // name and email are pre-filled from the previous step
    this.password = page.locator('[data-qa="password"]');
    this.days = page.locator('[data-qa="days"]');
    this.months = page.locator('[data-qa="months"]');
    this.years = page.locator('[data-qa="years"]');
    this.firstName = page.locator('[data-qa="first_name"]');
    this.lastName = page.locator('[data-qa="last_name"]');
    this.company = page.locator('[data-qa="company"]');
    this.address = page.locator('[data-qa="address"]');
    this.address2 = page.locator('[data-qa="address2"]');
    this.country = page.locator('[data-qa="country"]');
    this.state = page.locator('[data-qa="state"]');
    this.city = page.locator('[data-qa="city"]');
    this.zipcode = page.locator('[data-qa="zipcode"]');
    this.mobileNumber = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
    this.accountCreatedTitle = page.locator('[data-qa="account-created"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async fillAccountInfo(user) {
    await this.password.fill(user.password);
    await this.days.selectOption(user.birth_date);
    await this.months.selectOption({ label: user.birth_month });
    await this.years.selectOption(user.birth_year);
    await this.firstName.fill(user.firstname);
    await this.lastName.fill(user.lastname);
    await this.company.fill(user.company);
    await this.address.fill(user.address1);
    await this.address2.fill(user.address2);
    await this.country.selectOption({ label: user.country });
    await this.state.fill(user.state);
    await this.city.fill(user.city);
    await this.zipcode.fill(user.zipcode);
    await this.mobileNumber.fill(user.mobile_number);
  }

  async submit() {
    await this.createAccountButton.click();
  }
  async continueAfterSignup() {
    await this.continueButton.click();
  }
}

module.exports = { SignupPage };