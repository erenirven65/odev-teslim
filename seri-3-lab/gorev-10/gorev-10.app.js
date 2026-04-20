const express = require('express');
const helmet = require('helmet');
const app = express();

app.use(helmet()); // Güvenlik başlıklarını ekler

app.get('/', (req, res) => res.send('Görev 10: Helmet devrede.'));
app.listen(3010, () => console.log('Port 3010'));
