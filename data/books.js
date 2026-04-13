// ─── In-Memory Data Store ─────────────────────────────────────────────────────
// This acts as our "database" while the server is running.
// Data resets every time you restart the server.

let books = [
  { id: 1, title: "The Alchemist",       author: "Paulo Coelho",  year: 1988 },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee",  year: 1960 },
  { id: 3, title: "1984",                author: "George Orwell", year: 1949 },
];

// Auto-incrementing ID counter
let nextId = books.length + 1;

module.exports = {
  getBooks:    ()       => books,
  findById:    (id)     => books.find((b) => b.id === id),
  addBook:     (book)   => {
    const newBook = { id: nextId++, ...book };
    books.push(newBook);
    return newBook;
  },
  updateBook:  (id, data) => {
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) return null;
    books[index] = { ...books[index], ...data, id }; // id cannot be changed
    return books[index];
  },
  deleteBook:  (id)     => {
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) return null;
    const deleted = books[index];
    books.splice(index, 1);
    return deleted;
  },
};
