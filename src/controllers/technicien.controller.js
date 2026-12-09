
const technicienService = require("../services/technicien.service");

const updatePosition = async (req, res, next) => {
  try {
    const technicien = await technicienService.updatePosition(
      req.user._id,
      req.body.lastPosition
    );

    res.status(200).json({
      success: true,
      message: "Position mise à jour avec succès",
      data: {
        lastPosition: technicien.lastPosition,
        positionUpdatedAt: technicien.positionUpdatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

const updateAvailability = async (req, res, next) => {
  try {
    const technicien = await technicienService.updateAvailability(
      req.user._id,
      req.body.availability
    );

    res.status(200).json({
      success: true,
      message: "Disponibilité mise à jour avec succès",
      data: {
        availability: technicien.availability,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  updatePosition,
  updateAvailability,
};
