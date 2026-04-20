const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Görev 1: Temel Sunucu Aktif'));
app.listen(3001, () => console.log('Port 3001'));
