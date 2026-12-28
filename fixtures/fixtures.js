const base = require('@playwright/test');
const { LoginPage } = require('../pages/login.po');
const { RegisterPage } = require('../pages/register.po');
const { HomePage } = require('../pages/home.po');
const { registerUser } = require('../helpers/api-helper');
const { buildUser } = require('./test-data');

const test = base.test.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),

  // A fresh account for each test, created through the API
  newUser: async ({ playwright }, use) => {
    const api = await playwright.request.newContext({
      baseURL: 'https://api.practicesoftwaretesting.com',
      extraHTTPHeaders: { Accept: 'application/json' },
    });
    const user = buildUser();
    const res = await registerUser(api, user);
    base.expect(res.status(), await res.text()).toBe(201);
    await use(user);
    await api.dispose();
  },
});

module.exports = { test, expect: base.expect };