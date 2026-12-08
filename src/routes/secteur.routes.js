
const express = require("express");
const secteurController = require("../controllers/secteur.controller");
const validate = require("../middlewares/validate");
const secteurValidator = require("../validators/secteur.validator");

const router = express.Router();

router.get("/", secteurController.getAll);
router.get("/:id",
    validate({ params: secteurValidator.getById }),
    secteurController.getById
);

module.exports = router;
