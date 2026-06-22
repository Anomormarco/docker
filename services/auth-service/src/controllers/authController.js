const axios = require("axios");
const bcrypt = require("bcryptjs");
const { createToken, verifyToken } = require("../models/authModel");

const databaseServiceUrl = process.env.DATABASE_SERVICE_URL || "http://localhost:3002";

async function register(req, res) {
  const { email, password, name } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const response = await axios.post(`${databaseServiceUrl}/users`, {
    email,
    passwordHash,
    name
  });

  const token = createToken(response.data);
  return res.status(201).json({ user: response.data, token });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const response = await axios.get(`${databaseServiceUrl}/users/by-email/${encodeURIComponent(email)}`);
  const user = response.data;
  const isValidPassword = await bcrypt.compare(password, user.passwordHash);

  if (!isValidPassword) {
    return res.status(401).json({ message: "invalid credentials" });
  }

  const token = createToken(user);
  return res.json({
    user: { id: user.id, email: user.email, name: user.name },
    token
  });
}

function verify(req, res) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "missing bearer token" });
  }

  try {
    return res.json({ user: verifyToken(token) });
  } catch (error) {
    return res.status(401).json({ message: "invalid token" });
  }
}

module.exports = {
  register,
  login,
  verify
};
