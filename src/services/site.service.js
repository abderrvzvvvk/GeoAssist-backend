
const mongoose = require("mongoose");
const siteRepository = require("../repositories/site.repository");
const secteurRepository = require("../repositories/secteur.repository");
const booleanPointInPolygon = require("@turf/boolean-point-in-polygon").default;

const create = async (clientId, siteData) => {
  if (!mongoose.isValidObjectId(clientId)) {
    const error = new Error("Identifiant du client invalide");
    error.statusCode = 400;
    throw error;
  }

  const secteur = await secteurRepository.findById(siteData.secteur);

  if (!secteur || !secteur.actif) {
    const error = new Error("Secteur introuvable ou inactif");
    error.statusCode = 404;
    throw error;
  }

  const point = {
    type: "Point",
    coordinates: siteData.position.coordinates,
  };

  const isInside = booleanPointInPolygon(
    point,
    secteur.limites
  );

  if (!isInside) {
    const error = new Error(
      "La position choisie se trouve en dehors du secteur sélectionné"
    );
    error.statusCode = 400;
    throw error;
  }

  return await siteRepository.create({
    ...siteData,
    client: clientId,
  });
};

const getMySites = async (clientId) => {
  return await siteRepository.findByClient(clientId);
};

const getById = async (siteId, clientId) => {
  if (!mongoose.isValidObjectId(siteId)) {
    const error = new Error("Identifiant du site invalide");
    error.statusCode = 400;
    throw error;
  }

  const site = await siteRepository.findById(siteId);

  if (!site) {
    const error = new Error("Site introuvable");
    error.statusCode = 404;
    throw error;
  }

  if (site.client._id.toString() !== clientId.toString()) {
    const error = new Error("Accès refusé à ce site");
    error.statusCode = 403;
    throw error;
  }

  return site;
};


const update = async (siteId, clientId, updateData) => {
  if (!mongoose.isValidObjectId(siteId)) {
    const error = new Error("Identifiant du site invalide");
    error.statusCode = 400;
    throw error;
  }

  const site = await siteRepository.findById(siteId);

  if (!site) {
    const error = new Error("Site introuvable");
    error.statusCode = 404;
    throw error;
  }

  if (site.client._id.toString() !== clientId.toString()) {
    const error = new Error("Accès refusé à ce site");
    error.statusCode = 403;
    throw error;
  }


  const secteurId = updateData.secteur || site.secteur._id;

  const secteur = await secteurRepository.findById(secteurId);

  if (!secteur || !secteur.actif) {
    const error = new Error("Secteur introuvable ou inactif");
    error.statusCode = 404;
    throw error;
  }


  const position = updateData.position || site.position;

  const point = {
    type: "Point",
    coordinates: position.coordinates,
  };

  const isInside = booleanPointInPolygon(point, secteur.limites);

  if (!isInside) {
    const error = new Error(
      "La position choisie se trouve en dehors du secteur sélectionné"
    );
    error.statusCode = 400;
    throw error;
  }

  return await siteRepository.updateById(
    siteId,
    clientId,
    updateData
  );
};


module.exports = {
  create,
  getMySites,
  getById,
  update,
};
