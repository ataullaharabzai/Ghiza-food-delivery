const express = require("express");
const router = express.Router();
const { getOrders, createOrder } = require("../../controllers/cms/dashboard.controller");

router.get("/", getOrders);
router.post("/", createOrder);

module.exports = router;
