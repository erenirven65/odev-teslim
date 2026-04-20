const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5, message: "Çok fazla deneme!" });
app.use('/login', limiter);

app.post('/login', (req, res) => res.send('Giriş isteği'));
app.listen(3007);
