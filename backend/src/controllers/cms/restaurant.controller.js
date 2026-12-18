const Restaurant = require("../../model/restaurants.model");

// 1. GET all restaurants
async function getRestaurants(req, res) {
  try {
    const restaurants = await Restaurant.find().sort({ createdAt: -1 });
    return res.status(200).json({
      message: "Restaurants fetched successfully",
      restaurants,
    });
  } catch (error) {
    console.error("Get restaurants error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// 2. ADD a new restaurant
async function addRestaurant(req, res) {
  try {
    const { hotal, address, owner, orders, status, request, approve } = req.body;

    if (!hotal || !address || !owner) {
      return res.status(400).json({
        message: "Restaurant name, address, and owner are required",
      });
    }

    const existing = await Restaurant.findOne({ hotal: hotal.trim() });
    if (existing) {
      return res.status(409).json({
        message: "A restaurant with this name already exists",
      });
    }

    const newRestaurant = await Restaurant.create({
      hotal,
      address,
      owner,
      orders: orders !== undefined ? Number(orders) : 0,
      status: status || "Pending",
      request: request || "Review",
      approve: approve || "Approve",
    });

    return res.status(201).json({
      message: "Restaurant added successfully",
      restaurant: newRestaurant,
    });
  } catch (error) {
    console.error("Add restaurant error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// 3. UPDATE a restaurant (details or status like Live / Suspended / Pending)
async function updateRestaurant(req, res) {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    if (updates.orders !== undefined) {
      updates.orders = Number(updates.orders);
    }

    const updatedRestaurant = await Restaurant.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedRestaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    return res.status(200).json({
      message: "Restaurant updated successfully",
      restaurant: updatedRestaurant,
    });
  } catch (error) {
    console.error("Update restaurant error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// 4. DELETE a restaurant
async function deleteRestaurant(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Restaurant.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    return res.status(200).json({
      message: "Restaurant deleted successfully",
      id,
    });
  } catch (error) {
    console.error("Delete restaurant error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  getRestaurants,
  addRestaurant,
  updateRestaurant,
  deleteRestaurant,
};
