const { sendError } = require("../utils/response");

function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.isOperational) {
    return sendError(res, err.code, err.message, err.statusCode);
  }

  return sendError(res, "INTERNAL_ERROR", "Something went wrong", 500);
}

module.exports = errorHandler;