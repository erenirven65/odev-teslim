const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const db = new sqlite3.Database(':memory:');

app.use(express.json());
db.serialize(() => {
    db.run("CREATE TABLE users (user TEXT, pass TEXT)");
    db.run("INSERT INTO users VALUES ('admin', '1234')");
});

// Zafiyetli Kod (G2 SQLi)
app.post('/vulnerable', (req, res) => {
    const q = `SELECT * FROM users WHERE user='${req.body.user}'`;
    db.get(q, (err, row) => res.send(row ? "Giriş Başarılı" : "Hata"));
});

// Güvenli Kod
app.post('/secure', (req, res) => {
    db.get('SELECT * FROM users WHERE user=?', [req.body.user], (err, row) => res.send(row ? "Giriş Başarılı" : "Hata"));
});

app.listen(3002, () => console.log('Port 3002'));

