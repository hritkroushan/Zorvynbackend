const path = require("path");
const sqlite3 = require("sqlite3").verbose();

let db;

function connectDb() {
  if (db) {
    return Promise.resolve(db);
  }

  const dbPath = path.resolve(process.cwd(), process.env.DB_FILE || "./database.sqlite");

  return new Promise((resolve, reject) => {
    const instance = new sqlite3.Database(dbPath, (error) => {
      if (error) {
        reject(error);
        return;
      }

      instance.run("PRAGMA foreign_keys = ON", (pragmaError) => {
        if (pragmaError) {
          reject(pragmaError);
          return;
        }

        db = instance;
        resolve(db);
      });
    });
  });
}

function getDb() {
  if (!db) {
    throw new Error("Database connection has not been initialized");
  }

  return db;
}

function run(query, params = []) {
  return new Promise((resolve, reject) => {
    getDb().run(query, params, function onRun(error) {
      if (error) {
        reject(error);
        return;
      }

      resolve({
        id: this.lastID,
        changes: this.changes
      });
    });
  });
}

function get(query, params = []) {
  return new Promise((resolve, reject) => {
    getDb().get(query, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(row || null);
    });
  });
}

function all(query, params = []) {
  return new Promise((resolve, reject) => {
    getDb().all(query, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(rows);
    });
  });
}

module.exports = {
  connectDb,
  getDb,
  run,
  get,
  all
};
