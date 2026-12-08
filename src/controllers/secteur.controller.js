
const secteurService = require("../services/secteur.service");

const getAll = async (req, res, next) => {
  try {
    const secteurs = await secteurService.getAllActive();

    return res.status(200).json({
      success: true,
      data: secteurs,
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const secteur = await secteurService.getById(id);

    return res.status(200).json({
      success: true,
      data: secteur,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAll,
  getById,
};
