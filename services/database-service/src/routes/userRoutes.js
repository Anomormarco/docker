const router = require("express").Router();
const userController = require("../controllers/userController");

router.post("/", userController.createUser);
router.get("/me", userController.getCurrentUser);
router.get("/by-email/:email", userController.getUserByEmail);

module.exports = router;
