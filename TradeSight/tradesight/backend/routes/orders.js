const express = require('express');
const jwt = require('jsonwebtoken');
const { getOrders, placeOrder, cancelOrder } = require('../controllers/orders');

const router = express.Router();

// Middleware to verify JWT
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

router.use(authenticate);

// Get orders
router.get('/', async (req, res) => {
  try {
    const orders = await getOrders(req.user.id);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Place order
router.post('/', async (req, res) => {
  const { symbol, type, side, quantity, price } = req.body;
  try {
    const order = await placeOrder(req.user.id, symbol, type, side, quantity, price);
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: 'Invalid order' });
  }
});

// Cancel order
router.delete('/:id', async (req, res) => {
  try {
    await cancelOrder(req.user.id, req.params.id);
    res.json({ message: 'Canceled' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
