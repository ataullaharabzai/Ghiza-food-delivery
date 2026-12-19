
const express = require("express");
const router = express.Router();

const { getStaff, addStaff, getCustomers, addCustomer} = require("../src/controllers/cms/user&role.controller");

router.get("/staff", getStaff);
router.post("/staff", addStaff);

router.get("/customers", getCustomers);
router.post("/customers", addCustomer);

module.exports = router;
