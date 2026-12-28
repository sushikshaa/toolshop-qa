const { test, expect } = require('../../fixtures/fixtures');
const cart = require('../../helpers/cart-helper');

test('add, update and remove a cart item', async ({ request }) => {
  const product = await cart.getAvailableProduct(request);
  const id = await cart.createCart(request);

  expect((await cart.addItem(request, id, product.id)).status()).toBe(200);

  expect((await cart.updateQuantity(request, id, product.id, 3)).status()).toBe(200);
  expect((await cart.getCart(request, id)).cart_items[0].quantity).toBe(3);

  expect((await cart.removeItem(request, id, product.id)).status()).toBe(204);
  expect((await cart.getCart(request, id)).cart_items).toHaveLength(0);
});

test('quantity of zero is rejected', async ({ request }) => {
  const product = await cart.getAvailableProduct(request);
  const id = await cart.createCart(request);
  expect((await cart.addItem(request, id, product.id, 0)).status()).toBe(422);
});