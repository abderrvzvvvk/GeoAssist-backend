
const mongoose = require("mongoose");

const interventionSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true,
        trim: true,
    },

    description: {
        type: String,
        required: true,
        trim: true,
    },


    statut: {
        type: String,
        enum: ["EN_ATTENTE", "AFFECTEE", "EN_COURS", "TERMINEE"],
        default: "EN_ATTENTE",
        required: true,
    },


    dateCreation: {
        type: Date,
        default: Date.now,
    },

    dateDebut: {
        type: Date,
        default: null,
    },

    dateFin: {
        type: Date,
        default: null,
    },

    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    site: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Site",
        required: true,
    },

    secteur: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Secteur",
        required: true,
    },

    technicien: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },

    position: {
        type: {
            type: String,
            enum: ["Point"],
            required: true,
        },
        coordinates: {
            type: [Number],
            required: true,
            validate: {
                validator: (coordinates) =>
                    coordinates.length === 2 &&
                    coordinates[0] >= -180 &&
                    coordinates[0] <= 180 &&
                    coordinates[1] >= -90 &&
                    coordinates[1] <= 90,
                message: "Les coordonnées GeoJSON doivent contenir une longitude et une latitude valides.",
            },
        },
    },

    historique: [
        {
            statut: {
                type: String,
                enum: ["EN_ATTENTE", "AFFECTEE", "EN_COURS", "TERMINEE"],
                required: true,
            },

            modifiePar: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
            },

            dateModification: {
                type: Date,
                default: Date.now,
            },
        },
    ],

    notes: [
        {
            contenu: {
                type: String,
                required: true,
                trim: true,
                minlength: 1,
                maxlength: 1000,
            },

            auteur: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
            },

            dateCreation: {
                type: Date,
                default: Date.now,
            },
        },
    ],




});
interventionSchema.index({ position: "2dsphere" });

module.exports = mongoose.model("Intervention", interventionSchema);