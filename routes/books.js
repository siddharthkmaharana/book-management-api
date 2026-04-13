const express = require("express");
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/booksController");

// GET    /books        → get all books
router.get("/", getAllBooks);

// GET    /books/:id    → get one book
router.get("/:id", getBookById);

// POST   /books        → create a book
router.post("/", createBook);

// PUT    /books/:id    → update a book
router.put("/:id", updateBook);

// DELETE /books/:id    → delete a book
router.delete("/:id", deleteBook);

module.exports = router;
