const express = require("express");
const protect = require("../middleware/auth");
const { sendSuccess } = require("../utils/response");

const router = express.Router();

router.get("/me", protect, (req, res) => {
  return sendSuccess(res, { user: req.user });
});

module.exports = router;