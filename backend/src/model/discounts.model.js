const mongoose = require("mongoose");

const discountSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      maxlength: 8,
    },
    discount_type: {
      type: String,
      enum: ["Percentage", "Fixed"],
      default: "Percentage",
      required: true,
    },
    val: {
      type: Number,
      required: true,
      min: 0,
    },
    cap: {
      type: Number,
      required: true,
      min: 0,
    },
    date: {
      type: String, 
      required: true,
    },
    redeemed: {
      type: Number,
      default: 0,
      min: 0,
    },
    targetAudience: {
      type: String,
      default: "New customer",
    },
    live: {
      type: Boolean,
      required: false,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Discount", discountSchema);
