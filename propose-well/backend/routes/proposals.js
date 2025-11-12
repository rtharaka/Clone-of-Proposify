const express = require('express');
const router = express.Router();

// GET all proposals
router.get('/', async (req, res) => {
  const pool = req.app.get('pool');
  try {
    const { rows } = await pool.query('SELECT * FROM proposals');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// GET a single proposal by ID
router.get('/:id', async (req, res) => {
  const pool = req.app.get('pool');
  const { id } = req.params;
  try {
    // Fetch proposal
    const proposalRes = await pool.query('SELECT * FROM proposals WHERE id = $1', [id]);
    if (proposalRes.rows.length === 0) {
      return res.status(404).json({ msg: 'Proposal not found' });
    }
    const proposal = proposalRes.rows[0];

    // Fetch sections for the proposal
    const sectionsRes = await pool.query('SELECT * FROM proposal_sections WHERE proposal_id = $1 ORDER BY section_order', [id]);
    proposal.sections = sectionsRes.rows;

    res.json(proposal);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// POST a new proposal
router.post('/', async (req, res) => {
  const pool = req.app.get('pool');
  const { title, status, value, user_id, client_id, template_id } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO proposals (title, status, value, user_id, client_id, template_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [title, status, value, user_id, client_id, template_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// PUT (update) a proposal by ID
router.put('/:id', async (req, res) => {
  const pool = req.app.get('pool');
  const { id } = req.params;
  const { title, status, value } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE proposals SET title = $1, status = $2, value = $3 WHERE id = $4 RETURNING *',
      [title, status, value, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Proposal not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// DELETE a proposal by ID
router.delete('/:id', async (req, res) => {
  const pool = req.app.get('pool');
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query('DELETE FROM proposals WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ msg: 'Proposal not found' });
    }
    res.json({ msg: 'Proposal deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
