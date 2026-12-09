
const User = require("../models/User");

const findByEmail = async (email) => {
  return await User.findOne({ email }).select("+password");
};

const findById = async (id) => {
  return await User.findById(id);
};

const updatePosition = async (technicienId, position) => {
  return await User.findOneAndUpdate(
    { _id: technicienId, role: "technicien" },
    {
      $set: {
        lastPosition: position,
        positionUpdatedAt: new Date(),
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

const updateAvailability = async (technicienId, availability) => {
  return await User.findOneAndUpdate(
    { _id: technicienId, role: "technicien" },
    { $set: { availability } },
    {
      new: true,
      runValidators: true,
    }
  );
};

module.exports = {
  findByEmail,
  findById,
  updatePosition,
  updateAvailability
};
