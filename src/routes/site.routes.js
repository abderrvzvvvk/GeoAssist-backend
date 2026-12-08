
const express = require("express");
const siteController = require("../controllers/site.controller");
const authenticate = require("../middlewares/authenticate");
const authorizeRole = require("../middlewares/authorizeRole");
const validate = require("../middlewares/validate");
const siteValidator = require("../validators/site.validator");

const router = express.Router();

router.use(authenticate, authorizeRole("client"));

router.post(
    "/",
    validate({ body: siteValidator.create }),
    siteController.create
);

router.get("/me", siteController.getMySites);

router.get(
    "/:id",
    validate({ params: siteValidator.getById }),
    siteController.getById
);

router.put(
    "/:id",
    validate({
        params: siteValidator.getById,
        body: siteValidator.update,
    }),
    siteController.update
);

module.exports = router;