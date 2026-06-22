const axios = require("axios");

const authServiceUrl = process.env.AUTH_SERVICE_URL || "http://localhost:3001";

async function requireAuth(req, res, next) {
  try {
    const response = await axios.get(`${authServiceUrl}/auth/verify`, {
      headers: {
        authorization: req.headers.authorization || ""
      }
    });

    req.headers["x-user-id"] = response.data.user.sub;
    req.headers["x-user-email"] = response.data.user.email;
    req.headers["x-user-name"] = response.data.user.name || "";
    return next();
  } catch (error) {
    return res.status(401).json({ message: "unauthorized" });
  }
}

module.exports = requireAuth;
