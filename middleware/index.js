// ─── Request Logger Middleware ────────────────────────────────────────────────
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}]  ${req.method}  ${req.originalUrl}`);
  next(); // Pass control to the next middleware / route handler
};

// ─── Global Error Handler Middleware ──────────────────────────────────────────
const errorHandler = (err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
  });
};

module.exports = { requestLogger, errorHandler };
