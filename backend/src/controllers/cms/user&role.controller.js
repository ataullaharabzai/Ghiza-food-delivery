const Staff = require("../../model/user&role.model");
const Customer = require("../../model/customer.model");


const getStaff = async (req, res) => {
  try {
    const staff = await Staff.find().sort({ createdAt: -1 });

    res.status(200).json(staff);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addStaff = async (req, res) => {
  try {
    const {name, adderss, role = "staff", scop, lastActive} = req.body;
    const newStaff = await Staff.create({
      name,
      adderss,
      role,
      scop,
      lastActive
    });
    res.status(201).json({
      message: "Staff added successfully",
      staff: newStaff,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });

    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addCustomer = async (req, res) => {
  try {
    const newCustomer = await Customer.create(req.body);

    res.status(201).json({
      message: "Customer added successfully",
      customer: newCustomer,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {getStaff, addStaff, getCustomers, addCustomer,};
