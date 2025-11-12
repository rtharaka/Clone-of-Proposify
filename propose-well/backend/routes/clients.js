const express = require('express');
const router = express.Router();

// GET all clients
router.get('/', async (req, res) => {
  const pool = req.app.get('pool');
  try {
    const { rows } = await pool.query('SELECT * FROM clients');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// GET a single client by ID
router.get('/:id', async (req, res) => {
  const pool = req.app.get('pool');
  const { id } = req.params;
  try {
    const { rows } = await pool.query('SELECT * FROM clients WHERE id = $1', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Client not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// POST a new client
router.post('/', async (req, res) => {
  const pool = req.app.get('pool');
  const { name, company_name, email, phone, website, address, notes, user_id } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO clients (name, company_name, email, phone, website, address, notes, user_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [name, company_name, email, phone, website, address, notes, user_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// PUT (update) a client by ID
router.put('/:id', async (req, res) => {
  const pool = req.app.get('pool');
  const { id } = req.params;
  const { name, company_name, email, phone, website, address, notes } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE clients SET name = $1, company_name = $2, email = $3, phone = $4, website = $5, address = $6, notes = $7 WHERE id = $8 RETURNING *',
      [name, company_name, email, phone, website, address, notes, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Client not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// DELETE a client by ID
router.delete('/:id', async (req, res) => {
  const pool = req.app.get('pool');
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM clients WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ msg: 'Client not found' });
    }
    res.json({ msg: 'Client deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
