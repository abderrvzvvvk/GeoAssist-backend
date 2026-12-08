const jwt = require("jsonwebtoken");
const userRepository = require("../repositories/user.repository");

const authenticate = async (req, res, next) => {
  try {
    // 1. Récupérer le token depuis le cookie
    const token = req.cookies?.token;

    if (!token) {
      const error = new Error("Authentification requise");
      error.statusCode = 401;
      throw error;
    }

    // 2. Vérifier le JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Récupérer l'utilisateur depuis MongoDB
    const user = await userRepository.findById(decoded.id);

    if (!user) {
      const error = new Error("Utilisateur introuvable");
      error.statusCode = 401;
      throw error;
    }

    // 4. Attacher l'utilisateur à la requête
    req.user = user;

    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" ||
        error.name === "TokenExpiredError") {
      error.statusCode = 401;
      error.message = "Token invalide ou expiré";
    }

    next(error);
  }
};

module.exports = authenticate;