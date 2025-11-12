const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all clients
router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM clients');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a single client by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM clients WHERE id = $1', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Client not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new client
router.post('/', async (req, res) => {
  try {
    const { name, company_name, email, phone, address, website, notes } = req.body;
    const { rows } = await db.query(
      'INSERT INTO clients (name, company_name, email, phone, address, website, notes) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [name, company_name, email, phone, address, website, notes]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a client
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, company_name, email, phone, address, website, notes } = req.body;
    const { rows } = await db.query(
      'UPDATE clients SET name = $1, company_name = $2, email = $3, phone = $4, address = $5, website = $6, notes = $7 WHERE id = $8 RETURNING *',
      [name, company_name, email, phone, address, website, notes, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Client not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a client
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rowCount } = await db.query('DELETE FROM clients WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Client not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
