const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/utenti.json');

const leggi = () => JSON.parse(fs.readFileSync(filePath, 'utf-8'));
const scrivi = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

router.get('/', (req, res) => {
  res.json(leggi());
});

router.post('/', (req, res) => {
  const lista = leggi();
  const nuovo = { id: Date.now(), ...req.body };
  lista.push(nuovo);
  scrivi(lista);
  res.status(201).json(nuovo);
});

router.delete('/:id', (req, res) => {
  let lista = leggi();
  lista = lista.filter(u => u.id !== parseInt(req.params.id));
  scrivi(lista);
  res.json({ message: 'Eliminato' });
});

module.exports = router;