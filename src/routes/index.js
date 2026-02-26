const express = require("express");
const router = express.Router();

router.use("/auth", require("./auth.routes"));
router.use("/user", require("./user.routes"));
router.get("/health", (req, res) => {
  res.json({ success: true, data: { status: "ok" } });
});

router.get("/error-test", (req, res, next) => {
  const AppError = require("../errors/AppError");
  next(new AppError("Test error", 400, "TEST_ERROR"));
});
module.exports = router;