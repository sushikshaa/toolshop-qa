const { test, expect } = require('../../fixtures/fixtures');

test.describe('Login UI', () => {
  test.beforeEach(async ({ loginPage }) => loginPage.goto());

  test('valid user can sign in', async ({ page, loginPage, newUser }) => {
    await loginPage.login(newUser.email, newUser.password);
    await expect(page).toHaveURL(/\/account$/);
  });

  test('wrong password shows an error', async ({ loginPage, newUser }) => {
    await loginPage.login(newUser.email, 'Wrong!Pass123');
    await expect(loginPage.error).toBeVisible();
  });
});