const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all proposals
router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM proposals');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a single proposal by ID with sections
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rows: proposalRows } = await db.query('SELECT * FROM proposals WHERE id = $1', [id]);
    if (proposalRows.length === 0) {
      return res.status(404).json({ error: 'Proposal not found' });
    }
    const { rows: sectionRows } = await db.query('SELECT * FROM proposal_sections WHERE proposal_id = $1 ORDER BY section_order', [id]);
    const proposal = proposalRows[0];
    proposal.sections = sectionRows;
    res.json(proposal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new proposal
router.post('/', async (req, res) => {
  try {
    const { title, client_id, template_id, theme, status, value } = req.body;
    const { rows } = await db.query(
      'INSERT INTO proposals (title, client_id, template_id, theme, status, value) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [title, client_id, template_id, theme, status, value]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a proposal
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, client_id, template_id, theme, status, value } = req.body;
    const { rows } = await db.query(
      'UPDATE proposals SET title = $1, client_id = $2, template_id = $3, theme = $4, status = $5, value = $6 WHERE id = $7 RETURNING *',
      [title, client_id, template_id, theme, status, value, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Proposal not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a proposal
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rowCount } = await db.query('DELETE FROM proposals WHERE id = $1', [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Proposal not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Proposal Sections ---

// Add a section to a proposal
router.post('/:id/sections', async (req, res) => {
  try {
    const { id: proposal_id } = req.params;
    const { title, content, section_order } = req.body;
    const { rows } = await db.query(
      'INSERT INTO proposal_sections (proposal_id, title, content, section_order) VALUES ($1, $2, $3, $4) RETURNING *',
      [proposal_id, title, content, section_order]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a proposal section
router.put('/:id/sections/:sectionId', async (req, res) => {
  try {
    const { sectionId } = req.params;
    const { title, content, section_order } = req..body;
    const { rows } = await db.query(
      'UPDATE proposal_sections SET title = $1, content = $2, section_order = $3 WHERE id = $4 RETURNING *',
      [title, content, section_order, sectionId]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Section not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a proposal section
router.delete('/:id/sections/:sectionId', async (req, res) => {
  try {
    const { sectionId } = req.params;
    const { rowCount } = await db.query('DELETE FROM proposal_sections WHERE id = $1', [sectionId]);
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Section not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
