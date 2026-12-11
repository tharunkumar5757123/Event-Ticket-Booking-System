export default function errorHandler(error, _req, res, _next) {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal server error';

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(error.errors).map((item) => item.message).join(', ');
  } else if (error.code === 11000) {
    statusCode = 409;
    message = 'A record with this unique value already exists';
  } else if (error.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid identifier';
  }

  res.status(statusCode).json({ error: message });
}

