const { createError, sendError } = require("../utils/response");

function notFoundHandler(req, res, next) {
  return next(createError(404, `Route not found: ${req.originalUrl}`));
}

function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;
  const message = error.message || "Internal server error";
  return sendError(res, statusCode, message, error.details || null);
}

module.exports = {
  notFoundHandler,
  errorHandler
};
