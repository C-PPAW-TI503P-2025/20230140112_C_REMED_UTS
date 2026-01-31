// app.js (Backend)
const cors = require('cors');
const express = require('express');
const app = express();
const port = 3000;
const apiRoutes = require('./routes/apiRoutes');

app.use(cors()); // Mengizinkan semua domain (untuk development aman)
app.use(express.json()); // Untuk membaca JSON body

// Gunakan routes
app.use('/api', apiRoutes);

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
    console.log(`Siap untuk UCP 1 Remedial`);
});