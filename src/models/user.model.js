const { get, run } = require("../config/db");

async function createUser(name, email, password) {
  const result = await run(
    `
      INSERT INTO users (name, email, password)
      VALUES (?, ?, ?)
    `,
    [name, email, password]
  );

  return findUserById(result.id);
}

function findUserByEmail(email) {
  return get(
    `
      SELECT id, name, email, password, created_at
      FROM users
      WHERE email = ?
    `,
    [email]
  );
}

function findUserById(id) {
  return get(
    `
      SELECT id, name, email, created_at
      FROM users
      WHERE id = ?
    `,
    [id]
  );
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById
};
