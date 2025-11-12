const { Pool } = require('pg');

const pool = new Pool({
  user: 'proposewell_user',
  host: 'localhost',
  database: 'proposewell',
  password: 'password',
  port: 5432,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};
