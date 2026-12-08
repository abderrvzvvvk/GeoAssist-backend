
const express = require("express");
const siteController = require("../controllers/site.controller");
const authenticate = require("../middlewares/authenticate");
const authorizeRole = require("../middlewares/authorizeRole");

const router = express.Router();

router.use(authenticate, authorizeRole("client"));

router.post("/", siteController.create);
router.get("/me", siteController.getMySites);
router.get("/:id", siteController.getById);
router.put("/:id", siteController.update);

module.exports = router;
