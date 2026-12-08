
const mongoose = require("mongoose");
const secteurRepository = require("../repositories/secteur.repository");

const getAllActive = async () => {
  return await secteurRepository.findAllActive();
};

const getById = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Identifiant du secteur invalide");
    error.statusCode = 400;
    throw error;
  }

  const secteur = await secteurRepository.findById(id);

  if (!secteur) {
    const error = new Error("Secteur introuvable");
    error.statusCode = 404;
    throw error;
  }

  return secteur;
};

module.exports = {
  getAllActive,
  getById,
};