const { createProxyMiddleware } = require("http-proxy-middleware");

const authServiceUrl = process.env.AUTH_SERVICE_URL || "http://localhost:3001";
const databaseServiceUrl = process.env.DATABASE_SERVICE_URL || "http://localhost:3002";

const proxyAuth = createProxyMiddleware({
  target: authServiceUrl,
  changeOrigin: true
});

const proxyUsers = createProxyMiddleware({
  target: databaseServiceUrl,
  changeOrigin: true
});

module.exports = {
  proxyAuth,
  proxyUsers
};
