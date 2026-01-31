// routes/apiRoutes.js
const express = require('express');
const router = express.Router();
const libraryController = require('../controllers/libraryController');
const { checkRole } = require('../middleware/authMiddleware');

// Public Routes
router.get('/books', libraryController.getAllBooks);

router.get('/books/:id', libraryController.getBookById);

// Admin Routes (Harus ada header x-user-role: admin)
router.post('/books', checkRole('admin'), libraryController.createBook);
router.put('/books/:id', checkRole('admin'), libraryController.updateBook);
router.delete('/books/:id', checkRole('admin'), libraryController.deleteBook);

// User Routes (Harus ada header x-user-role: user)
router.post('/borrow', checkRole('user'), libraryController.borrowBook);

module.exports = router;