const express = require("express");
const foodController = require("../../controllers/cms/food.controller");
const multer = require("multer");

const upload = multer({ dest: "../../../cmdDb/foodImages" });
const router = express.Router();

router.post("/createFood", upload.single("avatar"), foodController.createFood);
router.get('/getFoods', foodController.getFoods)
router.get('/getFood/:id', foodController.getFood)


module.exports = router