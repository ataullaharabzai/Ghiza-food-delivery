const express = require("express");
const foodController = require("../controllers/food.controller");
const isOwnerAuthenticated = require("../middlewares/owner.middleware");
const { upload } = require("../middlewares/multer.middleware");

const router = express.Router();

router.post(
  "/foods",
  isOwnerAuthenticated,
  upload.single("avatar"),
  foodController.setFood,
);
router.get("/foods", isOwnerAuthenticated, foodController.getAllFoods);
router.get("/foods/:id", isOwnerAuthenticated, foodController.getFoodById);
router.delete("/foods/:id", isOwnerAuthenticated, foodController.removeFood);
router.patch("/foods/:id", isOwnerAuthenticated, foodController.updateFood);

module.exports = router;
