const Order = require("../../model/orders.model");


const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};


const createOrder = async (req, res) => {
  try {

    const newOrder = await Order.create(req.body);
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(400).json({ message: "Failed to create order", error: error.message });
  }
};

module.exports = { getOrders, createOrder };
