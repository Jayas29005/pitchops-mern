const express = require('express');
const Gate = require('../models/Gate');

const router = express.Router();

// GET /api/gates — full live gate list
router.get('/', async (req, res) => {
  const gates = await Gate.find().sort({ code: 1 });
  res.json(gates.map((g) => g.toPublicJSON()));
});

// GET /api/gates/:code — single gate by code (e.g. "A")
router.get('/:code', async (req, res) => {
  const gate = await Gate.findOne({ code: req.params.code.toUpperCase() });
  if (!gate) return res.status(404).json({ error: 'Gate not found' });
  res.json(gate.toPublicJSON());
});

module.exports = router;
