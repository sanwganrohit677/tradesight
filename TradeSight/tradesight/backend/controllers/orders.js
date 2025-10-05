const { getDB } = require('../models/db');

function getOrders(userId) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM orders WHERE user_id = ?', [userId], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function placeOrder(userId, symbol, type, side, quantity, price) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.run('INSERT INTO orders (user_id, symbol, type, side, quantity, price, status) VALUES (?, ?, ?, ?, ?, ?, ?)', 
      [userId, symbol, type, side, quantity, price, 'open'], function(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, symbol, type, side, quantity, price, status: 'open' });
    });
  });
}

function cancelOrder(userId, orderId) {
  const db = getDB();
  return new Promise((resolve, reject) => {
    db.run('UPDATE orders SET status = ? WHERE id = ? AND user_id = ?', ['canceled', orderId, userId], function(err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

module.exports = { getOrders, placeOrder, cancelOrder };
