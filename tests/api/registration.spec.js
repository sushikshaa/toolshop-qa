const { test, expect } = require('../../fixtures/fixtures');
const { buildUser } = require('../../fixtures/test-data');
const { registerUser } = require('../../helpers/api-helper');

test.describe('Registration API', () => {
  test('new user is created', async ({ request }) => {
    const user = buildUser();
    const res = await registerUser(request, user);
    expect(res.status()).toBe(201);
    expect((await res.json()).email).toBe(user.email);
  });

  test('duplicate email is rejected', async ({ request, newUser }) => {
    const res = await registerUser(request, newUser);
    expect([409, 422]).toContain(res.status());
  });
});