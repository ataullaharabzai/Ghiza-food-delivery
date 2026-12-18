const express = require("express");
const router = express.Router();

const { saveOrder, getOrders } = require("../../controllers/cms/orders.controller");

router.post("/", saveOrder);
router.get("/", getOrders);

module.exports = router;