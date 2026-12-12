const mongoose = require("mongoose");
const Intervention = require("../models/Intervention");

const create = async (interventionData) => {
    return await Intervention.create(interventionData);
};

const findById = async (id) => {
    return await Intervention.findById(id)
        .populate("client", "name email telephone")
        .populate("site")
        .populate("secteur")
        .populate("technicien", "name email telephone")
        .populate("historique.modifiePar", "name role")
        .populate("notes.auteur", "name role");
};

const findByClient = async (clientId) => {
    return await Intervention.find({ client: clientId })
        .populate("site")
        .populate("secteur")
        .populate("technicien", "name email telephone")
        .sort({ dateCreation: -1 });
};

const findPending = async (secteurId) => {
    return await Intervention.find({
        statut: "EN_ATTENTE",
        secteur: secteurId,
        technicien: null,
    })
        .populate("site")
        .populate("secteur")
        .populate("client", "name telephone")
        .sort({ dateCreation: 1 });
};

const updateById = async (id, updateData) => {
    return await Intervention.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
    });
};


const takeCharge = async (id, technicienId) => {
    return await Intervention.findOneAndUpdate(
        {
            _id: id,
            statut: "EN_ATTENTE",
            technicien: null,
        },
        {
            $set: {
                statut: "AFFECTEE",
                technicien: technicienId,
            },
            $push: {
                historique: {
                    statut: "AFFECTEE",
                    modifiePar: technicienId,
                },
            },
        },
        {
            new: true,
            runValidators: true,
        }
    );
};

const start = async (id, technicienId) => {
    return await Intervention.findOneAndUpdate(
        {
            _id: id,
            statut: "AFFECTEE",
            technicien: technicienId,
        },
        {
            $set: {
                statut: "EN_COURS",
                dateDebut: new Date(),
            },
            $push: {
                historique: {
                    statut: "EN_COURS",
                    modifiePar: technicienId,
                },
            },
        },
        {
            new: true,
            runValidators: true,
        }
    );
};

const finish = async (id, technicienId) => {
    return await Intervention.findOneAndUpdate(
        {
            _id: id,
            statut: "EN_COURS",
            technicien: technicienId,
        },
        {
            $set: {
                statut: "TERMINEE",
                dateFin: new Date(),
            },
            $push: {
                historique: {
                    statut: "TERMINEE",
                    modifiePar: technicienId,
                },
            },
        },
        {
            new: true,
            runValidators: true,
        }
    );
};

const addNote = async (interventionId, noteData) => {
    return await Intervention.findByIdAndUpdate(
        interventionId,
        {
            $push: {
                notes: noteData,
            },
        },
        {
            new: true,
            runValidators: true,
        }
    )
        .populate("client", "name email telephone")
        .populate("technicien", "name email telephone")
        .populate("notes.auteur", "name role");
};

const findHistoryById = async (id) => {
    return await Intervention.findById(id)
        .select("historique")
        .populate("historique.modifiePar", "name role");
};

const findActiveByTechnicien = async (technicienId) => {
    return await Intervention.findOne({
        technicien: technicienId,
        statut: { $in: ["AFFECTEE", "EN_COURS"] },
    });
};

const findNearby = async (position, radius) => {
    const interventions = await Intervention.aggregate([
        {
            $geoNear: {
                near: position,
                distanceField: "distance",
                maxDistance: radius * 1000,
                spherical: true,
                query: {
                    statut: "EN_ATTENTE",
                    technicien: null,
                },
            },
        },
        {
            $limit: 5,
        },
        {
            $addFields: {
                distanceKm: {
                    $divide: ["$distance", 1000],
                },
            },
        },
        {
            $project: {
                distance: 0,
            },
        },
    ]);

    return await Intervention.populate(interventions, [
        { path: "client", select: "name telephone" },
        { path: "site" },
        { path: "secteur" },
    ]);
};

const findByFilters = async (filters) => {
    return await Intervention.find(filters)
        .populate("client", "name email telephone")
        .populate("site")
        .populate("secteur")
        .populate("technicien", "name email telephone")
        .sort({ dateCreation: -1 });
};

const getStatisticsByClient = async (clientId, dateDebut, dateFin) => {
    const clientObjectId = new mongoose.Types.ObjectId(clientId);
    const result = await Intervention.aggregate([
        {
            $match: {
                client: clientObjectId,
                dateCreation: {
                    $gte: dateDebut,
                    $lte: dateFin,
                },
            },
        },
        {
            $group: {
                _id: "$secteur",

                total: { $sum: 1 },

                enAttente: {
                    $sum: {
                        $cond: [{ $eq: ["$statut", "EN_ATTENTE"] }, 1, 0],
                    },
                },

                affectees: {
                    $sum: {
                        $cond: [{ $eq: ["$statut", "AFFECTEE"] }, 1, 0],
                    },
                },

                enCours: {
                    $sum: {
                        $cond: [{ $eq: ["$statut", "EN_COURS"] }, 1, 0],
                    },
                },

                terminees: {
                    $sum: {
                        $cond: [{ $eq: ["$statut", "TERMINEE"] }, 1, 0],
                    },
                },

                delaiMoyenResolution: {
                    $avg: {
                        $cond: [
                            {
                                $and: [
                                    { $eq: ["$statut", "TERMINEE"] },
                                    { $ne: ["$dateDebut", null] },
                                    { $ne: ["$dateFin", null] },
                                ],
                            },
                            {
                                $divide: [
                                    { $subtract: ["$dateFin", "$dateDebut"] },
                                    60000,
                                ],
                            },
                            null,
                        ],
                    },
                },
            },
        },
        {
            $lookup: {
                from: "secteurs",
                localField: "_id",
                foreignField: "_id",
                as: "secteur",
            },
        },
        {
            $unwind: {
                path: "$secteur",
                preserveNullAndEmptyArrays: true,
            },
        },
        {
            $project: {
                _id: 0,
                secteur: {
                    $ifNull: ["$secteur.libelle", "Secteur supprimé"],
                },
                total: 1,
                enAttente: 1,
                affectees: 1,
                enCours: 1,
                terminees: 1,
                delaiMoyenResolution: 1,
            },
        },
        {
            $sort: {
                secteur: 1,
            },
        },
    ]);

    return result;
};



module.exports = {
    create,
    findById,
    findByClient,
    findPending,
    updateById,
    takeCharge,
    start,
    finish,
    addNote,
    findHistoryById,
    findActiveByTechnicien,
    findNearby,
    findByFilters,
    getStatisticsByClient,

};
