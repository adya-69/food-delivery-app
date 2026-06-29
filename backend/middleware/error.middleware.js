function notFound(req, res) {
  res.status(404).json({ message: "Route not found" });
}

function errorHandler(err, req, res, next) {
  const status = Number(err.status || 500);
  const message = err.message || "Server error";
  if (process.env.NODE_ENV !== "production") {
    return res.status(status).json({ message, stack: err.stack });
  }
  return res.status(status).json({ message });
}

module.exports = { notFound, errorHandler };

