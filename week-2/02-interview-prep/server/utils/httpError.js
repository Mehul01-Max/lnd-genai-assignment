export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function errorHandler(err, req, res, next) {
  if (err.status) return res.status(err.status).json({ error: err.message });
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON body" });
  if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Database error" });
}
