
const express = require("express");
const secteurController = require("../controllers/secteur.controller");

const router = express.Router();

router.get("/", secteurController.getAll);
router.get("/:id", secteurController.getById);

module.exports = router;
