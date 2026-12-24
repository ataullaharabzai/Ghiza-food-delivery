const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
    },
    category: {
      type: String,
      required: true,
    },
    openingHours: {
      type: Object,
      default: "24 hours",
    },
    minPrice: {
      type: Number,
      required: true,
    },
    minPreparationTime: {
      type: String,
      required: true,
    },
    businessLicenseNumber: {
      type: String,
      required: true,
    },
    isAgreedToTheConditions: {
      type: Boolean,
      default: false,
    },
    coverImage: {
      type: String,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Owner",
      required: true,
    },
    orders: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order",
      },
    ],
    isVerified: {
      type: String,
      enum: ["Approved", "Rejected", "Pending"],
      default: "Pending",
    },
    status: {
      type: String,
      enum: ["Open", "Close"],
      default: "Open",
    },
    deliveryFee: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

const Restaurant = mongoose.model("Restaurant", restaurantSchema);

module.exports = Restaurant;
