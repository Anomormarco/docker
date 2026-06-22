const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const gatewayRoutes = require("./routes/gatewayRoutes");

const app = express();

app.use(cors());
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.json({ service: "api-gateway", status: "ok" });
});

app.use("/", gatewayRoutes);

module.exports = app;
