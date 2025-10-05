const { getDB } = require('../models/db');

function getLayout(userId) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.get('SELECT data FROM layouts WHERE user_id = ? ORDER BY saved_at DESC LIMIT 1', [userId], (err, row) => {
      if (err) reject(err);
      else resolve(row ? JSON.parse(row.data) : null);
    });
  });
}

function saveLayout(userId, data) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    const jsonData = JSON.stringify(data);
    db.run('INSERT INTO layouts (user_id, data) VALUES (?, ?)', [userId, jsonData], function(err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

module.exports = { getLayout, saveLayout };
