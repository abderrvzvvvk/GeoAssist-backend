
const Joi = require("joi");

const objectIdSchema = Joi.string()
  .pattern(/^[0-9a-fA-F]{24}$/)
  .messages({
    "string.pattern.base": "Identifiant MongoDB invalide",
  });

const positionSchema = Joi.object({
  type: Joi.string().valid("Point").required(),

  coordinates: Joi.array()
    .ordered(
      Joi.number().min(-180).max(180).required(),
      Joi.number().min(-90).max(90).required()
    )
    .length(2)
    .required(),
}).required();

const create = Joi.object({
  nom: Joi.string().trim().min(2).max(100).required(),

  adresse: Joi.string().trim().min(3).max(255).required(),

  position: positionSchema,

  description: Joi.string().trim().max(1000).allow(""),

  secteur: objectIdSchema.required(),
});

const update = Joi.object({
  nom: Joi.string().trim().min(2).max(100),

  adresse: Joi.string().trim().min(3).max(255),

  position: positionSchema,

  description: Joi.string().trim().max(1000).allow(""),

  secteur: objectIdSchema,
}).min(1);

const getById = Joi.object({
  id: objectIdSchema.required(),
});

module.exports = {
  create,
  update,
  getById,
};
