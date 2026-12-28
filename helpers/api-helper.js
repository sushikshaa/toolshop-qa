const registerUser = (request, user) =>
  request.post('/users/register', { data: user });

const loginUser = (request, email, password) =>
  request.post('/users/login', { data: { email, password } });

const getProfile = (request, token) =>
  request.get('/users/me', {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

module.exports = { registerUser, loginUser, getProfile };