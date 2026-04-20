const express = require('express');
const multer = require('multer');
const app = express();

const upload = multer({
    dest: 'uploads/',
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "image/png" || file.mimetype === "image/jpeg") cb(null, true);
        else cb(new Error("Sadece PNG/JPEG izinli!"));
    }
});

app.post('/upload', upload.single('dosya'), (req, res) => res.send('Yüklendi'));
app.listen(3008);
