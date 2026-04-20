const express = require('express');
const { execFile } = require('child_process');
const app = express();

app.get('/ping', (req, res) => {
    // Zafiyetli: exec('ping ' + req.query.ip);
    // Güvenli:
    execFile('ping', ['-c', '1', req.query.ip], (error, stdout) => {
        res.send('Ping tamamlandı.');
    });
});
app.listen(3006);
