const Secteur = require("../models/Secteur");

const findAllActive = async () => {
  return await Secteur.find({ actif: true });
};

const findById = async (id) => {
  return await Secteur.findById(id);
};

module.exports = {
  findAllActive,
  findById,
};