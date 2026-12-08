
const validate = (schemas) => {
  return (req, res, next) => {
    const options = {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    };

    for (const [property, schema] of Object.entries(schemas)) {
      const { error, value } = schema.validate(req[property], options);

      if (error) {
        return res.status(400).json({
          success: false,
          message: "Erreur de validation",
          errors: error.details.map((detail) => ({
            field: detail.path.join("."),
            message: detail.message,
          })),
        });
      }

      req[property] = value;
    }

    next();
  };
};

module.exports = validate;
