const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error.name === 'ValidationError') {
    const details = Object.values(error.errors || {}).map((validationError) => ({
      field: validationError.path,
      message: validationError.message,
    }));
    return res.status(400).json({ error: 'Validation failed', details });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid value', field: error.path });
  }

  const status = error.status || error.statusCode || 500;
  const message = status >= 500 ? 'Internal server error' : error.message;
  return res.status(status).json({ error: message });
};

module.exports = errorHandler;
