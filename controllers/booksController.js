const db = require("../data/books");

// GET /books — return all books
const getAllBooks = (req, res) => {
  const books = db.getBooks();
  res.status(200).json({
    success: true,
    count: books.length,
    data: books,
  });
};

// GET /books/:id — return a single book
const getBookById = (req, res) => {
  const id = parseInt(req.params.id);
  const book = db.findById(id);

  if (!book) {
    return res.status(404).json({ success: false, error: `Book with ID ${id} not found` });
  }

  res.status(200).json({ success: true, data: book });
};

// POST /books — add a new book
const createBook = (req, res) => {
  const { title, author, year } = req.body;

  // Basic validation
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      error: "Both 'title' and 'author' are required fields",
    });
  }

  const newBook = db.addBook({ title, author, year: year || null });
  res.status(201).json({ success: true, data: newBook });
};

// PUT /books/:id — update an existing book
const updateBook = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author, year } = req.body;

  if (!title && !author && !year) {
    return res.status(400).json({
      success: false,
      error: "Provide at least one field to update: title, author, or year",
    });
  }

  const updated = db.updateBook(id, { title, author, year });

  if (!updated) {
    return res.status(404).json({ success: false, error: `Book with ID ${id} not found` });
  }

  res.status(200).json({ success: true, data: updated });
};

// DELETE /books/:id — remove a book
const deleteBook = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = db.deleteBook(id);

  if (!deleted) {
    return res.status(404).json({ success: false, error: `Book with ID ${id} not found` });
  }

  res.status(200).json({
    success: true,
    message: `Book "${deleted.title}" deleted successfully`,
  });
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };
