const express = require('express');
const router = express.Router();

// GET all templates
router.get('/', async (req, res) => {
  const pool = req.app.get('pool');
  try {
    const { rows } = await pool.query('SELECT * FROM templates');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// GET a single template by ID
router.get('/:id', async (req, res) => {
  const pool = req.app.get('pool');
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM templates WHERE id = $1', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Template not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
