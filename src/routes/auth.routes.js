
const express = require("express");
const authController = require("../controllers/auth.controller");
const authValidator = require("../validators/auth.validator");

const router = express.Router();

router.post(
  "/login",
  authValidator.validateLogin,
  authController.login
);

module.exports = router;
