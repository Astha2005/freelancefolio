function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  if (err.code === 11000) {
    return res.status(409).json({ message: 'That value is already in use' });
  }
  const status = err.status || (err.name === 'ValidationError' ? 400 : 500);
  const message = status === 500 ? 'An unexpected server error occurred' : err.message;
  res.status(status).json({ message });
}

module.exports = { notFound, errorHandler };
