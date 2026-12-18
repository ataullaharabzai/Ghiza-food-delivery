const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true, 
    },
    customer: {
      type: String,
      required: true,
    },
    mode: {
      type: String,
      required: true, 
    },
    placed: {
      type: String,
      required: true, 
    },
    total: {
      type: String,
      required: true, 
    },
    status: {
      type: String,
      enum: ["New", "Preparing", "Ready"],
      default: "New",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
