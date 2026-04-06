const { getDb } = require("../config/db");

function initializeDatabase() {
  const db = getDb();

  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run(
        `
          CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `,
        (usersError) => {
          if (usersError) {
            reject(usersError);
            return;
          }

          db.run(
            `
              CREATE TABLE IF NOT EXISTS tasks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                status TEXT DEFAULT 'pending',
                user_id INTEGER NOT NULL,
                is_deleted BOOLEAN DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id)
              )
            `,
            (tasksError) => {
              if (tasksError) {
                reject(tasksError);
                return;
              }

              resolve();
            }
          );
        }
      );
    });
  });
}

module.exports = {
  initializeDatabase
};
