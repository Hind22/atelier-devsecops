const express = require('express');
const db = require('./db');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.post('/api/login', (req, res) => {
  const { username, password } = req.body ?? {};

  if (username === 'demo' && password === 'demo123') {
    return res.status(200).json({ message: 'Connexion réussie' });
  }

  return res.status(401).json({ message: 'Identifiant ou mot de passe incorrect' });
});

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
