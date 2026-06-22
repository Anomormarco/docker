const router = require("express").Router();
const { proxyAuth, proxyUsers } = require("../controllers/gatewayController");
const requireAuth = require("../middleware/authMiddleware");

router.use("/auth", proxyAuth);
router.use("/users", requireAuth, proxyUsers);

module.exports = router;
