const { test, expect } = require('../../fixtures/fixtures');

test('search shows matching products', async ({ homePage }) => {
  await homePage.goto();
  await homePage.search('pliers');
  await expect(homePage.productNames.first()).toContainText(/pliers/i);
});