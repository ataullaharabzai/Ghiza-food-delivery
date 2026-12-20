const express = require("express");
const foodController = require("../controllers/food.controller");
const isOwnerAuthenticated = require("../middlewares/owner.middleware");
const { upload } = require("../middlewares/multer.middleware");
const authorizeRoles = require("../middlewares/role.middleware");

const router = express.Router();

router.post(
  "/foods",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner"),
  upload.single("avatar"),
  foodController.setFood,
);
router.get(
  "/foods",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner", "admin"),
  foodController.getAllFoods,
);
router.get(
  "/foods/:id",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner", "admin"),
  foodController.getFoodById,
);
router.delete(
  "/foods/:id",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner", "admin"),
  foodController.removeFood,
);
router.patch(
  "/foods/:id",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner", "admin"),
  foodController.updateFood,
);

module.exports = router;
