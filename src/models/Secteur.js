
const mongoose = require("mongoose");

const secteurSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
    trim: true,
  },

  actif: {
    type: Boolean,
    default: true,
  },

  limites: {
    type: {
      type: String,
      enum: ["Polygon"],
      required: true,
    },
    coordinates: {
      type: [[[Number]]],
      required: true,
    },
  },
});

secteurSchema.index({ limites: "2dsphere" });

module.exports = mongoose.model("Secteur", secteurSchema);
