const express = require("express");
const restaurantController = require("../controllers/restaurant.controller");
const isOwnerAuthenticated = require("../middlewares/owner.middleware");
const authorizeRoles = require("../middlewares/role.middleware");
const { upload } = require("../middlewares/multer.middleware");

const router = express.Router();

router.post(
  "/restaurants",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner", "admin"),
  upload.single("logo"),
  restaurantController.saveRestaurant, 
);
router.get(
  "/restaurants",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner", "admin"),
  restaurantController.getAllRestaurants,
);
router.get(
  "/restaurants/:id",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner", "admin"),
  restaurantController.getRestaurantById,
);
router.delete(
  "/restaurants/:id",
  isOwnerAuthenticated,
  authorizeRoles("restaurantOwner", "admin"),
  restaurantController.removeRestaurant,
);

module.exports = router;
