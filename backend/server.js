const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/corsi', require('./routes/corsi'));
app.use('/api/attrezzature', require('./routes/attrezzature'));
app.use('/api/manutenzioni', require('./routes/manutenzioni'));
app.use('/api/utenti', require('./routes/utenti'));

app.listen(PORT, () => {
  console.log(`Server in ascolto su http://localhost:${PORT}`);
});