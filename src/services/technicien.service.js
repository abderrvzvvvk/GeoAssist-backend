
const mongoose = require("mongoose");
const userRepository = require("../repositories/user.repository");
const interventionRepository = require("../repositories/intervention.repository");

const updatePosition = async (technicienId, position) => {
  if (!mongoose.isValidObjectId(technicienId)) {
    const error = new Error("Identifiant du technicien invalide");
    error.statusCode = 400;
    throw error;
  }

  const technicien = await userRepository.findById(technicienId);

  if (!technicien || technicien.role !== "technicien") {
    const error = new Error("Technicien introuvable");
    error.statusCode = 404;
    throw error;
  }

  const updatedTechnicien = await userRepository.updatePosition(
    technicienId,
    position
  );

  return updatedTechnicien;
};

const updateAvailability = async (technicienId, availability) => {
  if (!mongoose.isValidObjectId(technicienId)) {
    const error = new Error("Identifiant du technicien invalide");
    error.statusCode = 400;
    throw error;
  }

  const technicien = await userRepository.findById(technicienId);

  if (!technicien || technicien.role !== "technicien") {
    const error = new Error("Technicien introuvable");
    error.statusCode = 404;
    throw error;
  }

  const activeIntervention =
    await interventionRepository.findActiveByTechnicien(technicienId);

  if (activeIntervention) {
    const error = new Error(
      "Vous ne pouvez pas modifier votre disponibilité avant de terminer votre intervention"
    );
    error.statusCode = 409;
    throw error;
  }

  return await userRepository.updateAvailability(
    technicienId,
    availability
  );
};

module.exports = {
  updatePosition,
  updateAvailability,
};
