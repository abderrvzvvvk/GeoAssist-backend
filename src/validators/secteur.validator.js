
const Joi = require("joi");

const objectIdSchema = Joi.string()
  .pattern(/^[0-9a-fA-F]{24}$/)
  .required()
  .messages({
    "string.pattern.base": "Identifiant du secteur invalide",
    "any.required": "Identifiant du secteur obligatoire",
  });

const getById = Joi.object({
  id: objectIdSchema,
});

module.exports = {
  getById,
};
