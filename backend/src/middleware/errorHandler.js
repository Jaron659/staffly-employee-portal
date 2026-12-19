/**
 * Global Express error handling middleware.
 * Normalizes known Sequelize and JSON parsing errors and never exposes stack traces.
 */
const errorHandler = (err, req, res, _next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request payload.',
    });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      success: false,
      message: 'Email already registered',
      errors: [{ field: 'email', message: 'Email already registered' }],
    });
  }

  if (err.name === 'SequelizeValidationError') {
    const errors = (err.errors || []).map((item) => ({
      field: item.path,
      message: item.message,
    }));
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  console.error('Unhandled error:', err.message);

  const statusCode = err.statusCode || 500;
  const message =
    statusCode < 500 && err.message ? err.message : 'An unexpected server error occurred.';

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;
