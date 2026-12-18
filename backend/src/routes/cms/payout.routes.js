const express = require("express");
const router = express.Router();
const { getPayouts, addPayout} = require("../../controllers/cms/payout.controller");

router.get("/", getPayouts);
router.post("/", addPayout);

module.exports = router;
