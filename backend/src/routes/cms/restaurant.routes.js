const express = require("express");
const router = express.Router();
const {
  getRestaurants,
  addRestaurant,
  updateRestaurant,
  deleteRestaurant,
} = require("../../controllers/cms/restaurant.controller");

router.get("/", getRestaurants);
router.post("/add", addRestaurant);
router.patch("/:id", updateRestaurant);
router.delete("/:id", deleteRestaurant);

module.exports = router;
