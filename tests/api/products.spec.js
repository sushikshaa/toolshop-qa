const { test, expect } = require('../../fixtures/fixtures');

test.describe('Products API', () => {
  for (const path of ['/products', '/products/search?q=pliers']) {
    test(`GET ${path} returns products`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.status()).toBe(200);
      expect((await res.json()).data.length).toBeGreaterThan(0);
    });
  }

  test('unknown product returns 404', async ({ request }) => {
    expect((await request.get('/products/does-not-exist')).status()).toBe(404);
  });
});