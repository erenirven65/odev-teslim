const express = require('express');
const app = express();
// Örnek: Güvenli veritabanı sorgusu simülasyonu
app.get('/fatura/:id', (req, res) => {
    const userId = 1; // Session'dan geldiği varsayılır
    // Zafiyetli: SELECT * FROM faturas WHERE id = req.params.id
    // Güvenli: SELECT * FROM faturas WHERE id = req.params.id AND user_id = userId
    res.send('Güvenli fatura sorgulama simülasyonu');
});
app.listen(3005);
