const { test, expect } = require('../../fixtures/fixtures');
const { getAvailableProduct } = require('../../helpers/cart-helper');

test('logged-in user can place an order', async ({
  page, request, loginPage, newUser,
}) => {
  test.slow(); // long end-to-end flow: triples the timeout

  // Login
  await loginPage.goto();
  const loginResponse = page.waitForResponse(
    (r) => r.url().includes('/users/login') && r.request().method() === 'POST',
  );
  await loginPage.login(newUser.email, newUser.password);
  expect((await loginResponse).status()).toBe(200);
  await expect(page).toHaveURL(/\/account$/);

  // Add a product to the cart
  const product = await getAvailableProduct(request);
  await page.goto(`/product/${product.id}`);

  const addToCart = page.getByTestId('add-to-cart');
  await expect(addToCart).toBeEnabled();
  await addToCart.click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Cart and sign-in steps
  await page.goto('/checkout');
  await page.getByTestId('proceed-1').click();
  await page.getByTestId('proceed-2').click();

  // Address: street, city and state come from the saved account
  const houseNumber = page.getByTestId('house_number');
  const proceed = page.getByTestId('proceed-3');
  await expect(page.getByTestId('street')).not.toHaveValue('');

  // Retry if a late form update clears the house number
  await expect(async () => {
    await houseNumber.fill('1');
    await expect(proceed).toBeEnabled({ timeout: 2000 });
  }).toPass({ timeout: 10000 });
  await proceed.click();

  // Payment: first click checks payment, second places the order
  await page.getByTestId('payment-method').selectOption('cash-on-delivery');
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('payment-success-message')).toBeVisible();
  await page.getByTestId('finish').click();
  await expect(page.locator('#order-confirmation')).toContainText(/INV/i);
});