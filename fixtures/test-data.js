const { uniqueEmail, strongPassword } = require('../utils/utils');

const buildUser = () => ({
  first_name: 'QA',
  last_name: 'Tester',
  dob: '1990-01-01',
  phone: '0612345678',
  email: uniqueEmail(),
  password: strongPassword(),
  address: {
    street: 'Test Street 1',
    city: 'Amsterdam',
    state: 'Noord-Holland',
    country: 'NL',
    postal_code: '1011 AB',
  },
});

module.exports = { buildUser };