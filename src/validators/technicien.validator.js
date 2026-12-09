
const Joi = require("joi");

const updatePosition = Joi.object({
  lastPosition: Joi.object({
    type: Joi.string().valid("Point").required(),
    coordinates: Joi.array()
      .items(Joi.number().required())
      .length(2)
      .required()
      .custom((coordinates, helpers) => {
        const [longitude, latitude] = coordinates;

        if (longitude < -180 || longitude > 180) {
          return helpers.error("any.invalid");
        }

        if (latitude < -90 || latitude > 90) {
          return helpers.error("any.invalid");
        }

        return coordinates;
      }, "GeoJSON coordinates validation")
      .messages({
        "array.length": "Les coordonnées doivent contenir longitude et latitude",
        "any.invalid": "Les coordonnées géographiques sont invalides",
      }),
  })
    .required()
    .unknown(false),
}).unknown(false);

const updateAvailability = Joi.object({
  availability: Joi.boolean().required(),
}).unknown(false);

module.exports = {
  updatePosition,
  updateAvailability,
};