const jwt = require("jsonwebtoken");
const AppError = require("../errors/AppError");

const JWT_SECRET = "supersecret";

function protect(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Unauthorized", 401, "NO_TOKEN"));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    next(new AppError("Invalid token", 401, "INVALID_TOKEN"));
  }
}

module.exports = protect;