const User = require("../models/userModel");

async function createUser(req, res) {
  try {
    const { email, passwordHash, name } = req.body;

    if (!email || !passwordHash) {
      return res.status(400).json({ message: "email and passwordHash are required" });
    }

    const result = await User.create({ email, passwordHash, name });
    delete result.passwordHash;

    return res.status(201).json(result);
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "email already exists" });
    }

    return res.status(500).json({ message: "failed to create user" });
  }
}

async function getUserByEmail(req, res) {
  const user = await User.findByEmail(req.params.email);

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  return res.json(user);
}

async function getCurrentUser(req, res) {
  return res.json({
    id: req.headers["x-user-id"],
    email: req.headers["x-user-email"],
    name: req.headers["x-user-name"] || ""
  });
}

module.exports = {
  createUser,
  getUserByEmail,
  getCurrentUser
};
