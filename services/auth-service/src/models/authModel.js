const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWT_SECRET || "change-me-in-production";

function createToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    jwtSecret,
    { expiresIn: "1h" }
  );
}

function verifyToken(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = {
  createToken,
  verifyToken
};


