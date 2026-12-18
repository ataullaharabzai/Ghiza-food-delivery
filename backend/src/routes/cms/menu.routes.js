const express = require("express");
const menuController = require("../../controllers/cms/menu.controller");
const router = express.Router();

router.post("/addItem", menuController.addItem);
router.get("/getItems", menuController.getItems);
router.get("getItem", menuController.getItemById);

module.exports = router