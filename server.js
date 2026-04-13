const express = require("express");
const cors = require("cors");
const bookRoutes = require("./routes/books");
const { requestLogger, errorHandler } = require("./middleware");

const app = express();
const PORT = 3000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());                     // Allow cross-origin requests
app.use(express.json());             // Parse incoming JSON bodies
app.use(requestLogger);              // Log every incoming request

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use("/books", bookRoutes);

// Health-check root route
app.get("/", (req, res) => {
  res.json({
    message: "📚 Books API is running!",
    endpoints: {
      "GET    /books":        "Get all books",
      "GET    /books/:id":    "Get a book by ID",
      "POST   /books":        "Add a new book",
      "PUT    /books/:id":    "Update a book by ID",
      "DELETE /books/:id":    "Delete a book by ID",
    },
  });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}`);
  console.log(`📖 Visit http://localhost:${PORT} to see all endpoints\n`);
});
