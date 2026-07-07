const express = require('express');
const Gate = require('../models/Gate');
const { respond } = require('../utils/assistant');

const router = express.Router();

// POST /api/chat  { message: string }
router.post('/', async (req, res) => {
  const { message } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'message is required' });
  }
  const gates = (await Gate.find()).map((g) => g.toPublicJSON());
  const reply = respond(message, gates);
  res.json({ reply });
});

module.exports = router;
