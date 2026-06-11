const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));

// Middleware
app.use((req, res, next) => {
    console.log(`${req.method} isteği geldi`);
    next();
});

// Statik dosyalar
app.use(express.static(__dirname));

// Ana sayfa
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Form gönderme
app.post("/basvuru", (req, res) => {

    const { ad, email, kurs } = req.body;

    if (!ad || !email || !kurs) {
        return res.send("Lütfen tüm alanları doldurun.");
    }

    res.send(`
        <h2>Başvurunuz Alındı</h2>
        <p><strong>Ad:</strong> ${ad}</p>
        <p><strong>E-posta:</strong> ${email}</p>
        <p><strong>Kurs:</strong> ${kurs}</p>
    `);
});

app.listen(3000, () => {
    console.log("Sunucu çalışıyor: http://localhost:3000");
});