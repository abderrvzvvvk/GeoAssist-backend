
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            minlength: 8,
            select: false,
        },

        telephone: {
            type: String,
            trim: true,
        },

        role: {
            type: String,
            required: true,
            enum: ["client", "technicien"],
        },

        availability: {
            type: Boolean,
            default: false,
        },

        lastPosition: {
            type: {
                type: String,
                enum: ["Point"],
            },
            coordinates: {
                type: [Number],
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

        positionUpdatedAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);


userSchema.index({ lastPosition: "2dsphere" });

module.exports = mongoose.model("User", userSchema);
