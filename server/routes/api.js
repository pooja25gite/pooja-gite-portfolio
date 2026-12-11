const express = require('express');
const router = express.Router();
const pool = require('../db/db');

// GET /api/projects - Fetch projects from PostgreSQL (with fallback if DB isn't running yet)
router.get('/projects', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM projects ORDER BY id ASC');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.warn('PostgreSQL unavailable, serving fallback project data:', err.message);
    res.status(200).json({
      success: true,
      source: 'fallback',
      data: []
    });
  }
});

// POST /api/contact - Store contact form inquiry in PostgreSQL
router.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and message are required.'
    });
  }

  try {
    const query = `
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES ($1, $2, $3, $4)
      RETURNING id, created_at
    `;
    const values = [name.trim(), email.trim(), (subject || 'Portfolio Inquiry').trim(), message.trim()];
    const result = await pool.query(query, values);

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been saved to PostgreSQL.',
      data: result.rows[0]
    });
  } catch (err) {
    console.error('Database insert error:', err.message);
    return res.status(500).json({
      success: false,
      error: 'Failed to store message in database. Please verify PostgreSQL connection.'
    });
  }
});

module.exports = router;
