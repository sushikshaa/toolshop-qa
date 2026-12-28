const { test, expect } = require('../../fixtures/fixtures');
const { getAvailableProduct } = require('../../helpers/cart-helper');

test('add, update and remove a product', async ({ page, request }) => {
  const product = await getAvailableProduct(request);
  await page.goto(`/product/${product.id}`);

  const addToCart = page.getByTestId('add-to-cart');
  await expect(addToCart).toBeEnabled();
  await addToCart.click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  await page.getByTestId('nav-cart').click();
  await expect(page.getByTestId('product-title')).toContainText(product.name);

  const quantity = page.getByTestId('product-quantity');
  await quantity.fill('2');
  await quantity.press('Tab');
  await expect(page.getByTestId('cart-quantity')).toHaveText('2');

  await page.locator('tbody .btn-danger').click();
  await expect(page.getByTestId('product-title')).toHaveCount(0);
});