const services = {
  auth: process.env.AUTH_SERVICE_URL || "http://localhost:3001",
  database: process.env.DATABASE_SERVICE_URL || "http://localhost:3002"
};

module.exports = services;
