const express = require("express");
const restaurantController = require("../controllers/restaurant.controller");
const isOwnerAuthenticated = require("../middlewares/owner.middleware");

const router = express.Router();

router.post(
  "/restaurants",
  isOwnerAuthenticated,
  restaurantController.saveRestaurant,
);
router.get(
  "/restaurants",
  isOwnerAuthenticated,
  restaurantController.getAllRestaurants,
);
router.get(
  "/restaurants/:id",
  isOwnerAuthenticated,
  restaurantController.getRestaurantById,
);
router.delete(
  "/restaurants/:id",
  isOwnerAuthenticated,
  restaurantController.removeRestaurant,
);

module.exports = router;
