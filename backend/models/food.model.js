const mongoose = require("mongoose");

const foodSchema = mongoose.Schema({
  id: { type: String, required: true, unique: true },
  roleID: { type: String, required: false, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  desc: { type: String, required: true },
  rating: { type: Number, default: 0 },
  restaurant: { type: String, required: true },
});

const foodModel = mongoose.model("food", foodSchema);

module.exports = foodModel;
