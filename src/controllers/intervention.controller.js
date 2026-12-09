
const interventionService = require("../services/intervention.service");

const create = async (req, res, next) => {
    try {
        const intervention = await interventionService.create(
            req.user._id,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Intervention créée avec succès",
            data: intervention,
        });
    } catch (error) {
        next(error);
    }
};

const getMyInterventions = async (req, res, next) => {
    try {
        const interventions = await interventionService.getMyInterventions(
            req.user._id
        );

        return res.status(200).json({
            success: true,
            data: interventions,
        });
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const intervention = await interventionService.getById(
            req.params.id,
            req.user._id,
            req.user.role
        );

        return res.status(200).json({
            success: true,
            data: intervention,
        });
    } catch (error) {
        next(error);
    }
};


const takeCharge = async (req, res, next) => {
    try {
        const intervention = await interventionService.takeCharge(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            success: true,
            message: "Intervention prise en charge avec succès",
            data: intervention,
        });
    } catch (error) {
        next(error);
    }
};

const start = async (req, res, next) => {
    try {
        const intervention = await interventionService.start(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            success: true,
            message: "Intervention démarrée avec succès",
            data: intervention,
        });
    } catch (error) {
        next(error);
    }
};

const finish = async (req, res, next) => {
    try {
        const intervention = await interventionService.finish(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            success: true,
            message: "Intervention terminée avec succès",
            data: intervention,
        });
    } catch (error) {
        next(error);
    }
};

const addNote = async (req, res, next) => {
    try {
        const intervention = await interventionService.addNote(
            req.params.id,
            req.user._id,
            req.user.role,
            req.body.contenu
        );

        res.status(200).json({
            success: true,
            message: "Note ajoutée avec succès",
            data: intervention,
        });
    } catch (error) {
        next(error);
    }
};

const getHistory = async (req, res, next) => {
    try {
        const historique = await interventionService.getHistory(
            req.params.id,
            req.user._id,
            req.user.role
        );

        res.status(200).json({
            success: true,
            message: "Historique récupéré avec succès",
            data: historique,
        });
    } catch (error) {
        next(error);
    }
};

const getNearbyInterventions = async (req, res, next) => {
    try {
        const interventions =
            await interventionService.getNearbyInterventions(
                req.user._id,
                Number(req.query.radius)
            );

        return res.status(200).json({
            success: true,
            message: "Interventions proches récupérées avec succès",
            data: interventions,
        });
    } catch (error) {
        next(error);
    }
};

const getInterventions = async (req, res, next) => {
    try {
        const interventions = await interventionService.getInterventions(
            req.user._id,
            req.user.role,
            {
                statut: req.query.statut,
                secteur: req.query.secteur,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Interventions récupérées avec succès",
            data: interventions,
        });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    create,
    getMyInterventions,
    getById,
    takeCharge,
    start,
    finish,
    addNote,
    getHistory,
    getNearbyInterventions,
    getInterventions,
};
