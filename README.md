# 📚 Books REST API — Node.js + Express

A simple in-memory REST API for CRUD operations on a list of books.

---

## 📁 Project Structure

```
books-api/
├── server.js                   # Entry point — starts Express server
├── package.json
├── data/
│   └── books.js                # In-memory "database" + helper functions
├── routes/
│   └── books.js                # Route definitions (GET, POST, PUT, DELETE)
├── controllers/
│   └── booksController.js      # Business logic for each route
└── middleware/
    └── index.js                # Logger + error handler middleware
```

---

## 🚀 Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
# Production mode
npm start

# Development mode (auto-restarts on file change)
npm run dev
```

Server runs at **http://localhost:3000**

---

## 🔗 API Endpoints

| Method | Endpoint       | Description          |
|--------|----------------|----------------------|
| GET    | /books         | Get all books        |
| GET    | /books/:id     | Get a book by ID     |
| POST   | /books         | Add a new book       |
| PUT    | /books/:id     | Update a book by ID  |
| DELETE | /books/:id     | Delete a book by ID  |

---

## 🧪 Testing with Postman

### GET all books
- Method: `GET`
- URL: `http://localhost:3000/books`

### GET book by ID
- Method: `GET`
- URL: `http://localhost:3000/books/1`

### POST — Add a new book
- Method: `POST`
- URL: `http://localhost:3000/books`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "year": 1925
}
```

### PUT — Update a book
- Method: `PUT`
- URL: `http://localhost:3000/books/1`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "The Alchemist (Updated Edition)",
  "author": "Paulo Coelho",
  "year": 1993
}
```

### DELETE — Remove a book
- Method: `DELETE`
- URL: `http://localhost:3000/books/2`

---

## 📦 Key Concepts Covered

| Concept       | Where used                              |
|---------------|-----------------------------------------|
| REST API      | All CRUD endpoints in `/routes/books.js`|
| Express.js    | `server.js` — app setup & routing      |
| HTTP Methods  | GET, POST, PUT, DELETE                  |
| JSON Handling | `express.json()` middleware             |
| Middleware    | Logger & error handler in `/middleware` |
| CRUD          | Create, Read, Update, Delete operations |
| Status Codes  | 200, 201, 400, 404, 500 used correctly  |
