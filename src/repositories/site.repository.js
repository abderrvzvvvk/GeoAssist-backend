
const Site = require("../models/Site");

const create = async (siteData) => {
  return await Site.create(siteData);
};

const findById = async (id) => {
  return await Site.findById(id)
    .populate("secteur")
    .populate("client", "name email telephone");
};

const findByClient = async (clientId) => {
  return await Site.find({ client: clientId })
    .populate("secteur")
    .sort({ _id: -1 });
};

const updateById = async (id, clientId, updateData) => {
  return await Site.findOneAndUpdate(
    { _id: id, client: clientId },
    updateData,
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("secteur")
    .populate("client", "name email telephone");
};

module.exports = {
  create,
  findById,
  findByClient,
  updateById,
};
