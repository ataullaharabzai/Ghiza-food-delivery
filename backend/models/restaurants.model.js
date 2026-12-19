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
      required: true
    },
    email: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    logo: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    openingHours: {
      type: Object,
      default: "24 hours"
    },
    minPrice: {
      type: Number,
      required: true
    },
    minPreparationTime: {
      type: String,
      required: true
    },
    businessLicenseNumber: {
      type: String,
      required: true
    },
    isAgreedToTheConditions: {
      type: Boolean,
      default: false
    },
    // coverImage: {
    //   type: String,
    //   required: true
    // },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    orders: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      default: 0
    },
    isVerified: {
      type: String,
      enum: ["Approved", "Rejected", "Pending"],
      default: "Pending",
    },
    status: {
      type: String,
      enum: ["Open", "Close"],
      default: "Open"
    },
    deliveryFee: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

const Restaurant = mongoose.model("Restaurant", restaurantSchema);

module.exports = Restaurant
