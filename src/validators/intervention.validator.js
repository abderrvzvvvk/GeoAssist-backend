
const Joi = require("joi");

const objectIdSchema = Joi.string()
  .pattern(/^[0-9a-fA-F]{24}$/)
  .messages({
    "string.pattern.base": "Identifiant MongoDB invalide",
  });

const create = Joi.object({
  titre: Joi.string().trim().min(3).max(150).required(),

  description: Joi.string().trim().min(5).max(2000).required(),

  site: objectIdSchema.required(),
});

const getById = Joi.object({
  id: objectIdSchema.required(),
});

module.exports = {
  create,
  getById,
};
