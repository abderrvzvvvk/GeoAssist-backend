
const mongoose = require("mongoose");

const siteSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
        trim: true,
    },

    adresse: {
        type: String,
        required: true,
        trim: true,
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
                message: "Coordonnées GeoJSON invalides.",
            },
        },
    },

    description: {
        type: String,
        trim: true,
    },

    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    secteur: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Secteur",
        required: true,
    },
});

siteSchema.index({ position: "2dsphere" });

module.exports = mongoose.model("Site", siteSchema);
