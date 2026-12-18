const express = require("express");
const router = express.Router();
const addressController = require("../controllers/address.controller");
const isAuthenticated = require("../middlewares/auth.middlewares");

router.post("/addAddress", isAuthenticated, addressController.addAddress);
router.get("/getAddress", isAuthenticated, addressController.getAddress);
router.patch(
  "/default/:id",
  isAuthenticated,
  addressController.setDefaultAddress,
);
router.delete("/remove/:id", isAuthenticated, addressController.removeAddress);
router.patch("/update/:id", isAuthenticated, addressController.updateAddress)

module.exports = router;