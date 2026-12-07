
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
    },
  },

  description: {
    type: String,
    trim: true,
  },
});

siteSchema.index({ position: "2dsphere" });

module.exports = mongoose.model("Site", siteSchema);
