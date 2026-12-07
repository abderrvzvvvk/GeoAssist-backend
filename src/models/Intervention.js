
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
        enum: ["EN_ATTENTE", "EN_COURS", "TERMINEE"],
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
});

module.exports = mongoose.model("Intervention", interventionSchema);
