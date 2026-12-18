const express = require("express");
const authController = require("../../controllers/cms/auth.controller");
const authMiddleware = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", authController.createUser);
router.post("/login",  authController.login);
router.patch("/update/:id", authMiddleware, authController.update);
router.post("/logout", authMiddleware, authController.logout);

module.exports = router;
