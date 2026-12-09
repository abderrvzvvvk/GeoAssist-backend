const express = require("express");
const router = express.Router();

const statisticsController = require("../controllers/statistics.controller");
const authenticate = require("../middlewares/authenticate");
const authorizeRole = require("../middlewares/authorizeRole");

router.use(authenticate);
router.use(authorizeRole("client"));

router.get("/", statisticsController.getClientStatistics);

module.exports = router;