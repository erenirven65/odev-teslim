const express = require('express');
const cookieParser = require('cookie-parser');
const csrf = require('csurf');
const app = express();

app.use(cookieParser());
const csrfProtection = csrf({ cookie: true });

// Güvenli Form Render
app.get('/form', csrfProtection, (req, res) => {
    res.send(`<form method="POST" action="/process">
        <input type="hidden" name="_csrf" value="${req.csrfToken()}"><button>Gönder</button>
    </form>`);
});

// Güvenli Form İşleme
app.post('/process', express.urlencoded({ extended: false }), csrfProtection, (req, res) => {
    res.send('CSRF Token Doğrulandı!');
});

app.listen(3004, () => console.log('Port 3004'));
