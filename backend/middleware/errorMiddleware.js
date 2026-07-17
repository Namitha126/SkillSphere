const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log the error stack trace to the console for fast backend debugging
  console.error('\x1b[31m%s\x1b[0m', `[Server Error] -> ${err.message}`);

  // 1. Mongoose Bad ObjectId Error (e.g., searching for an ID that doesn't exist)
  if (err.name === 'CastError') {
    const message = `Resource not found with id of ${err.value}`;
    error = { message, statusCode: 404 };
  }

  // 2. Mongoose Duplicate Key Error (e.g., registering an email that already exists)
  if (err.code === 11000) {
    const message = 'Duplicate field value entered. Resource already exists.';
    error = { message, statusCode: 400 };
  }

  // 3. Mongoose Validation Error (e.g., missing a required schema field)
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((val) => val.message).join(', ');
    error = { message, statusCode: 400 };
  }

  // 4. JsonWebToken Errors
  if (err.name === 'JsonWebTokenError') {
    const message = 'Not authorized, token validation failed';
    error = { message, statusCode: 401 };
  }

  // Send the clean error structure back to your React app
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Server Error',
    // Only show the stack trace in development mode so you can debug lines easily
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = { errorHandler };