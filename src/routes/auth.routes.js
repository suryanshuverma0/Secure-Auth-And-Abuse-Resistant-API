const express = require("express");
const { z } = require("zod");
const validate = require("../middleware/validate");
const authController = require("../controllers/auth.controller");

const router = express.Router();

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);

module.exports = router;