
const express = require("express");
const technicienController = require("../controllers/technicien.controller");
const authenticate = require("../middlewares/authenticate");
const authorizeRole = require("../middlewares/authorizeRole");
const validate = require("../middlewares/validate");
const technicienValidator = require("../validators/technicien.validator");

const router = express.Router();

router.use(authenticate, authorizeRole("technicien"));

router.patch(
  "/me/position",
  validate({ body: technicienValidator.updatePosition }),
  technicienController.updatePosition
);

router.patch(
  "/me/disponibilite",
  validate({ body: technicienValidator.updateAvailability }),
  technicienController.updateAvailability
);

module.exports = router;
