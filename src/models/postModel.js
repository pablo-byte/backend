const pool = require('../config/database');

class PostModel {
  static async getAll() {
    const result = await pool.query(
      'SELECT id, name, description, created_at as createdAt FROM posts ORDER BY created_at DESC'
    );
    return result.rows;
  }

  static async getById(id) {
    const result = await pool.query(
      'SELECT id, name, description, created_at as createdAt FROM posts WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async create(name, description) {
    const result = await pool.query(
      'INSERT INTO posts (name, description) VALUES ($1, $2) RETURNING id, name, description, created_at as createdAt',
      [name, description]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      'DELETE FROM posts WHERE id = $1 RETURNING id, name, description, created_at as createdAt',
      [id]
    );
    return result.rows[0];
  }
}

module.exports = PostModel;

