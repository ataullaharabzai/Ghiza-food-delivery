const express = require("express");
const router = express.Router();
const { getPayouts } = require("../../controllers/cms/payout.controller");

router.get("/", getPayouts);

module.exports = router;
