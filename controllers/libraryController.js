// controllers/libraryController.js
const { Book, BorrowLog } = require('../models');

// 1. PUBLIC: Lihat Semua Buku [cite: 60]
exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.findAll();
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getBookById = async (req, res) => {
    try {
        const { id } = req.params; // Mengambil angka "1" dari URL
        const book = await Book.findByPk(id); // Mencari di database berdasarkan Primary Key (ID)

        if (!book) {
            return res.status(404).json({ message: "Buku tidak ditemukan" });
        }

        res.json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. ADMIN: Tambah Buku 
exports.createBook = async (req, res) => {
    try {
        const { title, author, stock } = req.body;
        // Validasi sederhana [cite: 83]
        if (!title || !author) return res.status(400).json({ msg: "Title dan Author wajib diisi" });

        const newBook = await Book.create({ title, author, stock });
        res.status(201).json({ msg: "Buku berhasil ditambahkan", data: newBook });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. USER: Pinjam Buku (Geolocation Logic) 
exports.borrowBook = async (req, res) => {
    // User ID diambil dari header sesuai instruksi User Mode [cite: 66]
    const userId = req.headers['x-user-id']; 
    const { bookId, latitude, longitude } = req.body;

    if (!userId) return res.status(400).json({ msg: "Header x-user-id diperlukan" });

    try {
        // Cek apakah buku ada
        const book = await Book.findByPk(bookId);
        if (!book) return res.status(404).json({ msg: "Buku tidak ditemukan" });

        // Cek stok
        if (book.stock < 1) return res.status(400).json({ msg: "Stok buku habis" });

        // LOGIC UTAMA: Kurangi stok & Catat Log
        await book.update({ stock: book.stock - 1 });

        const log = await BorrowLog.create({
            userId,
            bookId,
            borrowDate: new Date(),
            latitude,
            longitude
        });

        res.json({ 
            msg: "Peminjaman berhasil dicatat", 
            sisa_stok: book.stock,
            lokasi_user: { lat: latitude, long: longitude }
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 4. ADMIN: Update Buku
exports.updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, stock } = req.body;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({ message: "Buku tidak ditemukan" });
        }

        // Update data
        await book.update({
            title: title || book.title,     // Jika kosong, pakai data lama
            author: author || book.author,
            stock: stock || book.stock
        });

        res.json({ message: "Buku berhasil diupdate", data: book });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 5. ADMIN: Hapus Buku
exports.deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({ message: "Buku tidak ditemukan" });
        }

        await book.destroy(); // Hapus dari database

        res.json({ message: "Buku berhasil dihapus" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};