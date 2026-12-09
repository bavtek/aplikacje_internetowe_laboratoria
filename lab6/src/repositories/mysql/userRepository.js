const pool = require("../../db/mysql");

async function findByEmail(email) {
  const [rows] = await pool.execute(
    `SELECT id, first_name, last_name, email, password_hash, role
     FROM users
     WHERE email = ?`,
    [email]
  );
  return rows[0] ?? null;
}

async function findAll() {
  const [rows] = await pool.execute(
    `SELECT id, first_name, last_name, email, role
     FROM users
     ORDER BY last_name, id`
  );
  return rows;
}

async function create({ firstName, lastName, email, passwordHash }) {
  const [result] = await pool.execute(
    `INSERT INTO users (first_name, last_name, email, password_hash, role)
     VALUES (?, ?, ?, ?, 'user')`,
    [firstName, lastName, email, passwordHash]
  );
  return result.insertId;
}

module.exports = { findByEmail, findAll, create };
