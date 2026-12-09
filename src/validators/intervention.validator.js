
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

const addNote = Joi.object({
    contenu: Joi.string()
        .trim()
        .min(1)
        .max(1000)
        .required()
        .messages({
            "string.empty": "Le contenu de la note est obligatoire",
            "string.min": "La note doit contenir au moins 1 caractère",
            "string.max": "La note ne doit pas dépasser 1000 caractères",
            "any.required": "Le contenu de la note est obligatoire",
        }),
});

const getNearby = Joi.object({
    radius: Joi.number()
        .min(0.1)
        .max(50)
        .required()
        .messages({
            "number.base": "Le rayon doit être un nombre",
            "number.min": "Le rayon minimum est de 0.1 km",
            "number.max": "Le rayon maximum est de 50 km",
            "any.required": "Le rayon est obligatoire",
        }),
}).unknown(false);

const getInterventions = Joi.object({
    statut: Joi.string().valid(
        "EN_ATTENTE",
        "AFFECTEE",
        "EN_COURS",
        "TERMINEE"
    ),
    secteur: objectIdSchema,
}).unknown(false);

module.exports = {
  create,
  getById,
  addNote,
  getNearby,
  getInterventions,
};
