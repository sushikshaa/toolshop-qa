class RegisterPage {
  constructor(page) {
    this.page = page;
    this.submit = page.getByTestId('register-submit');
    this.firstNameError = page.getByTestId('first-name-error');
  }

  async goto() {
    await this.page.goto('/auth/register');
  }

  async fill(testId, value) {
    await this.page.getByTestId(testId).fill(value);
  }

  async register(user) {
    await this.fill('first-name', user.first_name);
    await this.fill('last-name', user.last_name);
    await this.fill('dob', user.dob);
    await this.page.getByTestId('country').selectOption(user.address.country);
    await this.fill('postal_code', user.address.postal_code);

    // The postcode lookup can overwrite the address, so wait for it first
    const lookup = this.page
      .waitForResponse(/postcode/i, { timeout: 5000 })
      .catch(() => null);
    await this.fill('house_number', '1');
    await this.page.getByTestId('house_number').blur();
    await lookup;

    await this.fill('street', user.address.street);
    await this.fill('city', user.address.city);
    await this.fill('state', user.address.state);
    await this.fill('phone', user.phone);
    await this.fill('email', user.email);
    await this.fill('password', user.password);
    await this.submit.click();
  }
}

module.exports = { RegisterPage };