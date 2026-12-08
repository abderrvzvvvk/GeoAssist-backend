const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {
    
    if (!req.user) {
      const error = new Error("Authentification requise");
      error.statusCode = 401;
      return next(error);
    }

    if (!allowedRoles.includes(req.user.role)) {
      const error = new Error(
        "Vous n'avez pas la permission d'accéder à cette ressource"
      );
      error.statusCode = 403;
      return next(error);
    }

    next();
  };
};

module.exports = authorizeRole;