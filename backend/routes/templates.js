const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all templates
router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM templates');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a single template by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM templates WHERE id = $1', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Template not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
