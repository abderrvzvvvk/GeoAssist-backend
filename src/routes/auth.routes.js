
const express = require("express");
const authController = require("../controllers/auth.controller");
const authValidator = require("../validators/auth.validator");
const authenticate = require("../middlewares/authenticate");

const router = express.Router();

router.post(
    "/login",
    authValidator.validateLogin,
    authController.login
);

router.post("/logout", authController.logout);

router.get("/me", authenticate, authController.getMe);

module.exports = router;
