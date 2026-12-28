const { randomUUID } = require('crypto');

const uniqueEmail = () => `qa-${randomUUID()}@example.com`;
const strongPassword = () => `Qa!9-${randomUUID().slice(0, 13)}`;

module.exports = { uniqueEmail, strongPassword };