const express = require('express');
const app = express();
const PORT = 3000;

// Simpan waktu server dijalankan
const serverStartTime = new Date();

// Route /
app.get('/', (req, res) => {
    res.send('Selamat datang di server Kelompok Chernobyl');
});

// Route /info
app.get('/info', (req, res) => {
    res.send(`Server dijalankan pada: ${serverStartTime}`);
});

// Route /anggota
app.get('/anggota', (req, res) => {
    res.json({
        kelompok: 'Chernobyl',
        anggota: [
            'Nadia',
            'Andi',
            'Rina'
        ]
    });
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
