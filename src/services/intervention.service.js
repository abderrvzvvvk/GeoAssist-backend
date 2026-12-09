
const mongoose = require("mongoose");
const interventionRepository = require("../repositories/intervention.repository");
const siteRepository = require("../repositories/site.repository");
const userRepository = require("../repositories/user.repository");

const create = async (clientId, interventionData) => {
    if (!mongoose.isValidObjectId(clientId)) {
        const error = new Error("Identifiant du client invalide");
        error.statusCode = 400;
        throw error;
    }

    const { site: siteId, titre, description } = interventionData;

    if (!mongoose.isValidObjectId(siteId)) {
        const error = new Error("Identifiant du site invalide");
        error.statusCode = 400;
        throw error;
    }

    const site = await siteRepository.findById(siteId);

    if (!site) {
        const error = new Error("Site introuvable");
        error.statusCode = 404;
        throw error;
    }

    if (site.client._id.toString() !== clientId.toString()) {
        const error = new Error("Vous n'êtes pas autorisé à utiliser ce site");
        error.statusCode = 403;
        throw error;
    }

    const intervention = await interventionRepository.create({
        titre,
        description,
        client: clientId,
        site: site._id,
        secteur: site.secteur._id,
        position: site.position,
        statut: "EN_ATTENTE",
        historique: [
            {
                statut: "EN_ATTENTE",
                modifiePar: clientId,
            },
        ],
    });

    return intervention;
};

const getInterventions = async (userId, role, filters = {}) => {
    if (!mongoose.isValidObjectId(userId)) {
        const error = new Error("Identifiant de l'utilisateur invalide");
        error.statusCode = 400;
        throw error;
    }

    const query = {};

    if (role === "client") {
        query.client = userId;
    } else if (role === "technicien") {
        query.technicien = userId;
    } else {
        const error = new Error("Rôle non autorisé");
        error.statusCode = 403;
        throw error;
    }

    if (filters.statut) {
        const statutsAutorises = [
            "EN_ATTENTE",
            "AFFECTEE",
            "EN_COURS",
            "TERMINEE",
        ];

        if (!statutsAutorises.includes(filters.statut)) {
            const error = new Error("Statut invalide");
            error.statusCode = 400;
            throw error;
        }

        query.statut = filters.statut;
    }

    if (filters.secteur) {
        if (!mongoose.isValidObjectId(filters.secteur)) {
            const error = new Error("Identifiant du secteur invalide");
            error.statusCode = 400;
            throw error;
        }

        query.secteur = filters.secteur;
    }

    return await interventionRepository.findByFilters(query);
};

const getMyInterventions = async (clientId) => {
    return await interventionRepository.findByClient(clientId);
};

const getById = async (interventionId, userId, role) => {
    if (!mongoose.isValidObjectId(interventionId)) {
        const error = new Error("Identifiant de l'intervention invalide");
        error.statusCode = 400;
        throw error;
    }

    const intervention = await interventionRepository.findById(interventionId);

    if (!intervention) {
        const error = new Error("Intervention introuvable");
        error.statusCode = 404;
        throw error;
    }

    const isClientOwner =
        role === "client" &&
        intervention.client._id.toString() === userId.toString();

    const isAssignedTechnician =
        role === "technicien" &&
        intervention.technicien &&
        intervention.technicien._id.toString() === userId.toString();

    if (!isClientOwner && !isAssignedTechnician) {
        const error = new Error("Accès refusé à cette intervention");
        error.statusCode = 403;
        throw error;
    }

    return intervention;
};


const takeCharge = async (interventionId, technicienId) => {
    if (!mongoose.isValidObjectId(interventionId)) {
        const error = new Error("Identifiant de l'intervention invalide");
        error.statusCode = 400;
        throw error;
    }

    const technicien = await userRepository.findById(technicienId);

    if (!technicien || technicien.role !== "technicien") {
        const error = new Error("Technicien introuvable");
        error.statusCode = 404;
        throw error;
    }

    if (!technicien.availability) {
        const error = new Error("Vous devez être disponible pour prendre une intervention");
        error.statusCode = 403;
        throw error;
    }

    if (!technicien.lastPosition) {
        const error = new Error("Vous devez enregistrer votre position avant de prendre une intervention");
        error.statusCode = 403;
        throw error;
    }

    const activeIntervention =
        await interventionRepository.findActiveByTechnicien(technicienId);

    if (activeIntervention) {
        const error = new Error("Vous avez déjà une intervention en cours de traitement");
        error.statusCode = 409;
        throw error;
    }

    const intervention = await interventionRepository.takeCharge(
        interventionId,
        technicienId
    );

    if (!intervention) {
        const error = new Error(
            "Intervention introuvable ou déjà prise en charge"
        );
        error.statusCode = 409;
        throw error;
    }

    return intervention;
};

const start = async (interventionId, technicienId) => {
    if (!mongoose.isValidObjectId(interventionId)) {
        const error = new Error("Identifiant de l'intervention invalide");
        error.statusCode = 400;
        throw error;
    }

    const intervention = await interventionRepository.start(
        interventionId,
        technicienId
    );

    if (!intervention) {
        const error = new Error(
            "Intervention introuvable, non affectée ou non assignée à ce technicien"
        );
        error.statusCode = 409;
        throw error;
    }

    return intervention;
};

const finish = async (interventionId, technicienId) => {
    if (!mongoose.isValidObjectId(interventionId)) {
        const error = new Error("Identifiant de l'intervention invalide");
        error.statusCode = 400;
        throw error;
    }

    const intervention = await interventionRepository.finish(
        interventionId,
        technicienId
    );

    if (!intervention) {
        const error = new Error(
            "Intervention introuvable, non démarrée ou non assignée à ce technicien"
        );
        error.statusCode = 409;
        throw error;
    }

    return intervention;
};

const addNote = async (interventionId, userId, role, contenu) => {
    if (!mongoose.isValidObjectId(interventionId)) {
        const error = new Error("Identifiant de l'intervention invalide");
        error.statusCode = 400;
        throw error;
    }

    const intervention = await interventionRepository.findById(interventionId);

    if (!intervention) {
        const error = new Error("Intervention introuvable");
        error.statusCode = 404;
        throw error;
    }

    if (
        role === "client" &&
        intervention.client._id.toString() !== userId.toString()
    ) {
        const error = new Error("Vous n'êtes pas autorisé à ajouter une note");
        error.statusCode = 403;
        throw error;
    }

    if (
        role === "technicien" &&
        (!intervention.technicien ||
            intervention.technicien._id.toString() !== userId.toString())
    ) {
        const error = new Error("Vous n'êtes pas autorisé à ajouter une note");
        error.statusCode = 403;
        throw error;
    }

    if (!["client", "technicien"].includes(role)) {
        const error = new Error("Rôle non autorisé");
        error.statusCode = 403;
        throw error;
    }

    if (intervention.statut === "TERMINEE") {
        const error = new Error(
            "Impossible d'ajouter une note à une intervention terminée"
        );
        error.statusCode = 409;
        throw error;
    }

    return await interventionRepository.addNote(interventionId, {
        contenu,
        auteur: userId,
    });
};

const getHistory = async (interventionId, userId, role) => {

    await getById(interventionId, userId, role);

    const intervention =
        await interventionRepository.findHistoryById(interventionId);

    return intervention.historique;
};

const getNearbyInterventions = async (technicienId, radius) => {
    if (!mongoose.isValidObjectId(technicienId)) {
        const error = new Error("Identifiant du technicien invalide");
        error.statusCode = 400;
        throw error;
    }

    if (
        typeof radius !== "number" ||
        !Number.isFinite(radius) ||
        radius < 0.1 ||
        radius > 50
    ) {
        const error = new Error("Le rayon doit être compris entre 0.1 et 50 km");
        error.statusCode = 400;
        throw error;
    }

    const technicien = await userRepository.findById(technicienId);

    if (!technicien || technicien.role !== "technicien") {
        const error = new Error("Technicien introuvable");
        error.statusCode = 404;
        throw error;
    }

    if (!technicien.availability) {
        const error = new Error(
            "Vous devez être disponible pour rechercher des interventions"
        );
        error.statusCode = 403;
        throw error;
    }

    if (!technicien.lastPosition) {
        const error = new Error(
            "Vous devez enregistrer votre position avant de rechercher des interventions"
        );
        error.statusCode = 403;
        throw error;
    }

    const activeIntervention =
        await interventionRepository.findActiveByTechnicien(technicienId);

    if (activeIntervention) {
        const error = new Error(
            "Vous avez déjà une intervention en cours de traitement"
        );
        error.statusCode = 409;
        throw error;
    }

    return await interventionRepository.findNearby(
        technicien.lastPosition,
        radius
    );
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
