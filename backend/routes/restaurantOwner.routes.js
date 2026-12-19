const express = require("express");
const ownerController = require("../controllers/restaurantOwner.controller");
const passport = require("passport");
const isOwnerAuthenticated = require("../middlewares/owner.middleware");
const {upload} = require("../middlewares/multer.middleware");

const router = express.Router();

router.post(
  "/register",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "coverImage", maxCount: 1 },
  ]),
  ownerController.ownerRegister,
);

router.post("/login", ownerController.ownerLogin);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);

router.get(
  "/google/redirect",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:5173/login",
    session: false,
  }),
);

router.patch("/update", isOwnerAuthenticated, ownerController.ownerUpdate);
router.post("/logout", isOwnerAuthenticated, ownerController.ownerLogout);
router.delete("/delete-account", isOwnerAuthenticated, ownerController.ownerDelete);
router.get("/current-user", isOwnerAuthenticated, ownerController.activeOwner);
router.patch(
  "/change-password",
  isOwnerAuthenticated,
  ownerController.changeCurrentPassword,
);

module.exports = router