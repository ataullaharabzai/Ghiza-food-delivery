const mongoose = require("mongoose");

const menuSchema = mongoose.Schema({
  id: { type: String, required: true, unique: true },
  roleID: { type: String, required: true }, // Add this line
  section: { type: String, required: true, default: "popular" },
  itemName: { type: String, required: true },
  desc: { type: String },
  price: { type: Number, required: true },
  status: { type: String, default: "Unavailable" }, // Capitalized to match frontend
  inStock: { type: Boolean, default: false }
});


const itemModel = mongoose.model("item", menuSchema);

module.exports = itemModel;
