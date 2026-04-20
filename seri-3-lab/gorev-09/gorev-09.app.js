const express = require('express');
const cors = require('cors');
const app = express();

// Zafiyetli: app.use(cors()); // Herkese açık
// Güvenli:
app.use(cors({ origin: 'https://guvenlisite.com' }));
app.get('/api/data', (req, res) => res.send('Özel Veri'));

app.listen(3009);
