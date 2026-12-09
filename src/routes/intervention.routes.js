
const express = require("express");
const interventionController = require("../controllers/intervention.controller");
const authenticate = require("../middlewares/authenticate");
const authorizeRole = require("../middlewares/authorizeRole");
const validate = require("../middlewares/validate");
const interventionValidator = require("../validators/intervention.validator");

const router = express.Router();

router.use(authenticate);

router.get(
    "/",
    authorizeRole("client", "technicien"),
    validate({ query: interventionValidator.getInterventions }),
    interventionController.getInterventions
);


router.post(
    "/",
    authorizeRole("client"),
    validate({ body: interventionValidator.create }),
    interventionController.create
);

router.get(
    "/proches",
    authorizeRole("technicien"),
    validate({ query: interventionValidator.getNearby }),
    interventionController.getNearbyInterventions
);

router.get(
    "/:id",
    authorizeRole("client", "technicien"),
    validate({ params: interventionValidator.getById }),
    interventionController.getById
);

router.patch(
    "/:id/prise-en-charge",
    authorizeRole("technicien"),
    validate({
        params: interventionValidator.getById,
    }),
    interventionController.takeCharge
);

router.patch(
    "/:id/demarrer",
    authorizeRole("technicien"),
    validate({ params: interventionValidator.getById }),
    interventionController.start
);

router.patch(
    "/:id/terminer",
    authorizeRole("technicien"),
    validate({ params: interventionValidator.getById }),
    interventionController.finish
);

router.post(
    "/:id/notes",
    authorizeRole("client", "technicien"),
    validate({
        params: interventionValidator.getById,
        body: interventionValidator.addNote,
    }),
    interventionController.addNote
);

router.get(
    "/:id/historique",
    authorizeRole("client", "technicien"),
    validate({
        params: interventionValidator.getById,
    }),
    interventionController.getHistory
);


module.exports = router;