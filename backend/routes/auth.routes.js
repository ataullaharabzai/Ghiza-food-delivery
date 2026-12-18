const express = require("express");
const authController = require("../controllers/auth.controller");
const passport = require("passport");
const isAuthenticated = require("../middlewares/auth.middlewares");
const { upload } = require("../middlewares/multer.middleware");

const router = express.Router();

router.post(
  "/register",
  upload.fields([
    {
      name: "avatar",
      maxCount: 1,
    },
    {
      name: "coverImage",
      maxCount: 1,
    },
  ]),
  authController.userRegister,
);

// Login
router.post("/login", authController.loginUser);

// Google Authentication
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);

// Google redirect
router.get(
  "/google/redirect",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:5174/login",
    session: false,
  }),
  authController.googleRedirect,
);

// Secure routes
router.patch("/update", isAuthenticated, authController.updateUser);
router.post("/logout", isAuthenticated, authController.logout);
router.delete("/delete-account", isAuthenticated, authController.deleteUser);
router.get("/current-user", isAuthenticated, authController.activeUser);
router.patch(
  "/change-password",
  isAuthenticated,
  authController.changeCurrentPassword,
);

module.exports = router;
