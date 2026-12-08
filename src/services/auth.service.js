const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userRepository = require("../repositories/user.repository");

const login = async (email, password) => {

    const user = await userRepository.findByEmail(email);

    if (!user) {
        const error = new Error("Email ou mot de passe incorrect");
        error.statusCode = 401;
        throw error;
    }


    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        const error = new Error("Email ou mot de passe incorrect");
        error.statusCode = 401;
        throw error;
    }

    
    const token = jwt.sign(
        {
            id: user._id,
            role: user.role,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d",
        }
    );

    return {
        token,
        user: {
            id: user._id,
            nom: user.name,
            email: user.email,
            role: user.role,
        },
    };
};

module.exports = {
    login,
};