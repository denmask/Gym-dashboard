const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/manutenzioni.json');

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

router.put('/:id', (req, res) => {
  const lista = leggi();
  const idx = lista.findIndex(m => m.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ message: 'Non trovato' });
  lista[idx] = { ...lista[idx], ...req.body };
  scrivi(lista);
  res.json(lista[idx]);
});

router.delete('/:id', (req, res) => {
  let lista = leggi();
  lista = lista.filter(m => m.id !== parseInt(req.params.id));
  scrivi(lista);
  res.json({ message: 'Eliminato' });
});

module.exports = router;