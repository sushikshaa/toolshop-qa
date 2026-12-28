const { test, expect } = require('../../fixtures/fixtures');
const { loginUser, getProfile } = require('../../helpers/api-helper');

test.describe('Login API', () => {
  test('valid login returns a working token', async ({ request, newUser }) => {
    const res = await loginUser(request, newUser.email, newUser.password);
    expect(res.status()).toBe(200);
    const { access_token } = await res.json();
    expect((await getProfile(request, access_token)).status()).toBe(200);
  });

  test('wrong password is rejected', async ({ request, newUser }) => {
    const res = await loginUser(request, newUser.email, 'Wrong!Pass123');
    expect(res.status()).toBe(401);
  });

  test('account locks after three wrong passwords', async ({ request, newUser }) => {
    for (let i = 0; i < 3; i++) {
      await loginUser(request, newUser.email, 'Wrong!Pass123');
    }
    const res = await loginUser(request, newUser.email, newUser.password);
    expect(res.status()).toBe(423);
  });

  test('profile without a token is rejected', async ({ request }) => {
    expect((await getProfile(request)).status()).toBe(401);
  });
});