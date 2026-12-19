
const mongoose = require("mongoose");

const payoutSchema = new mongoose.Schema(
  {
    period: {
      type: String,
      required: true,
      trim: true
    },
    gross: {
      type: Number,
      required: true,
      min: 0
    },
    platformFee: {
      type: Number,
      required: true,
      min: 0
    },
    net: {
      type: Number,
      required: true,
      min: 0
    },
    status: {
      type: String,
      enum: ["Paid", "Scheduled"],
      default: "Scheduled"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payout", payoutSchema);
