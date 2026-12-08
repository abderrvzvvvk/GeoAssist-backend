
const Joi = require("joi");

const loginSchema = Joi.object({
  email: Joi.string()
    .trim()
    .lowercase()
    .email()
    .required()
    .messages({
      "string.email": "Email invalide",
      "any.required": "Email obligatoire",
      "string.empty": "Email obligatoire",
    }),

  password: Joi.string()
    .min(8)
    .required()
    .messages({
      "string.min": "Le mot de passe doit contenir au moins 8 caractères",
      "any.required": "Mot de passe obligatoire",
      "string.empty": "Mot de passe obligatoire",
    }),
});

const validateLogin = (req, res, next) => {
  const { error, value } = loginSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: "Erreur de validation",
      errors: error.details.map((detail) => detail.message),
    });
  }

  req.body = value;
  next();
};

module.exports = {
  validateLogin,
};
