const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/corsi.json');

const leggi = () => JSON.parse(fs.readFileSync(filePath, 'utf-8'));
const scrivi = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

router.get('/', (req, res) => {
  res.json(leggi());
});

router.post('/', (req, res) => {
  const corsi = leggi();
  const nuovo = { id: Date.now(), ...req.body };
  corsi.push(nuovo);
  scrivi(corsi);
  res.status(201).json(nuovo);
});

router.put('/:id', (req, res) => {
  const corsi = leggi();
  const idx = corsi.findIndex(c => c.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ message: 'Non trovato' });
  corsi[idx] = { ...corsi[idx], ...req.body };
  scrivi(corsi);
  res.json(corsi[idx]);
});

router.delete('/:id', (req, res) => {
  let corsi = leggi();
  corsi = corsi.filter(c => c.id !== parseInt(req.params.id));
  scrivi(corsi);
  res.json({ message: 'Eliminato' });
});

module.exports = router;