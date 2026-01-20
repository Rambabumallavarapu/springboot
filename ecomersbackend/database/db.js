const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',        // your DB user
  password: 'postager',
  database: 'rambabu2',
  port: 5432,
});

const connection = async () => {
  try {
    const client = await pool.connect();
    console.log('PostgreSQL connected successfully');
    client.release(); // release back to pool
  } catch (error) {
    console.error('PostgreSQL connection error:', error);
  }
};

module.exports = { pool, connection };