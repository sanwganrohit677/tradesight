const { getDB } = require('./db');

function getUserByEmail(email) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function createUser(email, password, name) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.run('INSERT INTO users (email, password, name) VALUES (?, ?, ?)', [email, password, name], function(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, email, name });
    });
  });
}

module.exports = { getUserByEmail, createUser };
