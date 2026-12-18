const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    hotal: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    owner: {
      type: String,
      required: true,
      trim: true,
    },
    orders: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ["Live", "Suspended", "Pending"],
      default: "Pending",
    },
    request: {
      type: String,
      default: "Review",
    },
    approve: {
      type: String,
      default: "Approve",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", restaurantSchema);
