
const User = require("../models/User");

const findByEmail = async (email) => {
  return await User.findOne({ email }).select("+password");
};

const findById = async (id) => {
  return await User.findById(id);
};

module.exports = {
  findByEmail,
  findById,
};
