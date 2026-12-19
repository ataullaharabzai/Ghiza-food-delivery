const express = require("express");
const discountController = require("../src/controllers/cms/discounts.controller");

const router = express.Router();

router.get("/", discountController.getDiscounts);
router.post("/create", discountController.createDiscount);
router.patch("/toggle/:id", discountController.toggleLiveStatus);


module.exports = router;
