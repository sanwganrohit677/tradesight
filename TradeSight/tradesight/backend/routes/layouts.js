const express = require('express');
const jwt = require('jsonwebtoken');
const { getLayout, saveLayout } = require('../controllers/layouts');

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

// Get layout
router.get('/', async (req, res) => {
  try {
    const layout = await getLayout(req.user.id);
    res.json(layout);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Save layout
router.post('/', async (req, res) => {
  const { data } = req.body;
  try {
    await saveLayout(req.user.id, data);
    res.json({ message: 'Saved' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
