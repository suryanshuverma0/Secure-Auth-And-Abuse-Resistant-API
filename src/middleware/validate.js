const AppError = require("../errors/AppError");

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        new AppError("Invalid input", 400, "VALIDATION_ERROR")
      );
    }

    req.body = result.data;
    next();
  };
}

module.exports = validate;