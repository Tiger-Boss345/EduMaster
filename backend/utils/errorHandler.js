class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const errors = {
  VALIDATION_ERROR: (message) => new AppError(message, 400),
  UNAUTHORIZED: (message) => new AppError(message || 'Unauthorized', 401),
  FORBIDDEN: (message) => new AppError(message || 'Forbidden', 403),
  NOT_FOUND: (message) => new AppError(message || 'Not Found', 404),
  CONFLICT: (message) => new AppError(message || 'Conflict', 409),
  INTERNAL_ERROR: (message) => new AppError(message || 'Internal Server Error', 500)
};

module.exports = {
  AppError,
  asyncHandler,
  errors
};
