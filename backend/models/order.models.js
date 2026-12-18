const mongoose = require("mongoose");

// Schema for Extra items
const extraItemsSchema = new mongoose.Schema(
  {
    item: {
      type: String,
    },
    price: {
      type: Number,
    },
    quantity: {
      type: Number,
    },
  },
  { timestamps: true },
);

const orderItems = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  portions: {
    type: String,
    enum: ["Normal", "Large", "Family"],
  },
  spiceLevel: {
    type: String,
    enum: ["Mild", "Medium", "Hot", "Extra Hot"],
  },
  note: {
    type: String,
  },
  extraItems: [{ type: extraItemsSchema, default: [] }],
  price: {
    type: Number,
    required: true,
  },
  // avatar: {
  //   type: String,
  // },
  quantity: {
    type: Number,
    required: true,
  },
});

// Order Schema
const orderSchema = new mongoose.Schema(
  {
    items: {
      type: [orderItems],
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
    },
    address: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
    },
    when: {
      type: String,
      enum: ["As soon as possible", "Schedule for later"],
      default: "As soon as possible",
      required: true,
    },
    payment: {
      type: String,
      enum: ["HesabPay", "Cash on delivery", "Ghiza wallet"],
      default: "HesabPay",
      required: true,
    },
    orderType: {
      type: String,
    },
    tip: {
      type: String,
      enum: ["0", "20", "50", "100"],
      default: "No tip",
    },
    status: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Preparing",
        "Ready",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },
    totalAmount: {
      type: Number,
    },
    note: {
      type: String
    }
  },
  { timestamps: true },
);

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
