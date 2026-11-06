const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

app.post('/api/items', async (req, res) => {
  const { name } = req.body ?? {};

  if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ error: 'Le nom de l’article est invalide' });
  }

  const result = await db.query(
    'INSERT INTO test_items (name) VALUES ($1) RETURNING id, name',
    [name.trim()]
  );
  return res.status(201).json(result.rows[0]);
});

module.exports = app;
