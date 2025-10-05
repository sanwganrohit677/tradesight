const { getDB } = require('../models/db');

function getWatchlist(userId) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.all('SELECT symbol FROM watchlists WHERE user_id = ?', [userId], (err, rows) => {
      if (err) reject(err);
      else resolve(rows.map(row => row.symbol));
    });
  });
}

function addToWatchlist(userId, symbol) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.run('INSERT INTO watchlists (user_id, symbol) VALUES (?, ?)', [userId, symbol], function(err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

function removeFromWatchlist(userId, symbol) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM watchlists WHERE user_id = ? AND symbol = ?', [userId, symbol], function(err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

module.exports = { getWatchlist, addToWatchlist, removeFromWatchlist };
