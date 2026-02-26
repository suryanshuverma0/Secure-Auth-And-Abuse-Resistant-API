const jwt = require("jsonwebtoken");
const AppError = require("../errors/AppError");
const { createUser, findUserByEmail } = require("../utils/userStore");
const { sendSuccess } = require("../utils/response");
const bcrypt = require("bcrypt");
const asyncWrapper = require("../utils/asyncWrapper");

const JWT_SECRET = "supersecret"; // temporary

exports.register = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;

  if (findUserByEmail(email)) {
    throw new AppError("User already exists", 400, "USER_EXISTS");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  createUser({ email, password: hashedPassword });

  return sendSuccess(res, { message: "User registered" }, 201);
});

exports.login = async (req, res, next) => {
  const { email, password } = req.body;

  const user = findUserByEmail(email);

const isMatch = user && await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return next(new AppError("Invalid credentials", 401, "INVALID_LOGIN"));
  }


  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });

  return sendSuccess(res, { token });
};
