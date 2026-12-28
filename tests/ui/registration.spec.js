const { test, expect } = require('../../fixtures/fixtures');
const { buildUser } = require('../../fixtures/test-data');

test.describe('Registration UI', () => {
  test.beforeEach(async ({ registerPage }) => registerPage.goto());

  test('new user can register', async ({ page, registerPage }) => {
    await registerPage.register(buildUser());
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('empty form shows validation errors', async ({ registerPage }) => {
    await registerPage.submit.click();
    await expect(registerPage.firstNameError).toBeVisible();
  });
});