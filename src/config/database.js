const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhosted',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'tcit_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

// Crear tabla de posts si no existe
pool.on('connect', async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Tabla posts verificada/creada correctamente');
  } catch (error) {
    console.error('Error al crear tabla:', error);
  }
});

module.exports = pool;

