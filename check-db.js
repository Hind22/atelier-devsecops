const pool = require('./src/db');

const verifyConnection = async () => {
  try {
    const result = await pool.query('SELECT 1');
    console.log(`Connexion PostgreSQL réussie : SELECT 1 -> ${result.rows[0]['?column?']}`);
  } catch (error) {
    console.error('Échec de la connexion PostgreSQL :', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

verifyConnection();
