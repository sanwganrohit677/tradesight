const express = require('express');
const jwt = require('jsonwebtoken');
const { getWatchlist, addToWatchlist, removeFromWatchlist } = require('../controllers/watchlist');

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

// Get watchlist
router.get('/', async (req, res) => {
  try {
    const items = await getWatchlist(req.user.id);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Add to watchlist
router.post('/', async (req, res) => {
  const { symbol } = req.body;
  try {
    await addToWatchlist(req.user.id, symbol);
    res.json({ message: 'Added' });
  } catch (err) {
    res.status(400).json({ error: 'Already exists' });
  }
});

// Remove from watchlist
router.delete('/:symbol', async (req, res) => {
  try {
    await removeFromWatchlist(req.user.id, req.params.symbol);
    res.json({ message: 'Removed' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
