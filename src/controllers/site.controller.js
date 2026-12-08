
const siteService = require("../services/site.service");

const create = async (req, res, next) => {
  try {
    const site = await siteService.create(req.user._id, req.body);

    return res.status(201).json({
      success: true,
      message: "Site créé avec succès",
      data: site,
    });
  } catch (error) {
    next(error);
  }
};

const getMySites = async (req, res, next) => {
  try {
    const sites = await siteService.getMySites(req.user._id);

    return res.status(200).json({
      success: true,
      data: sites,
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const site = await siteService.getById(
      req.params.id,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      data: site,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const site = await siteService.update(
      req.params.id,
      req.user._id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Site modifié avec succès",
      data: site,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  create,
  getMySites,
  getById,
  update,
};
