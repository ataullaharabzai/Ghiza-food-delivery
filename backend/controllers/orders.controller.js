const { successMsg } = require("../utils/response.util");
const User = require("../models/auth.model");
const Order = require("../models/order.model");
const Food = require("../models/food.model");
const calculateOrderPrice = require("../services/orderPrice.services");

async function setOrders(req, res, next) {
  try {
    const {
      items,
      orderType,
      when,
      note,
      tip = 0,
      payment,
      address,
    } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      const error = new Error("User not found or not authorized");
      error.statusCode = 401;
      return next(error);
    }

    if (!Array.isArray(items) || items.length === 0) {
      const error = new Error("Order must contain at least one item");
      error.statusCode = 400;
      return next(error);
    }

    const tipAmount = Number(tip);

    if (![0, 20, 50, 100].includes(tipAmount)) {
      const error = new Error("Invalid tip amount");
      error.statusCode = 400;
      return next(error);
    }

    if (orderType === "Delivery" && !address) {
      const error = new Error("Delivery address is required");
      error.statusCode = 400;
      return next(error);
    }

    const formattedAllItems = [];
    let itemsSubtotal = 0;
    let restaurant = null;

    for (const item of items) {
      if (!item.foodId) {
        const error = new Error("Food ID is required");
        error.statusCode = 400;
        return next(error);
      }

      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1) {
        const error = new Error("Invalid food quantity");
        error.statusCode = 400;
        return next(error);
      }

      const food = await Food.findById(item.foodId).populate("restaurant");

      if (!food) {
        const error = new Error("Food not found");
        error.statusCode = 404;
        return next(error);
      }

      if (!food.restaurant) {
        const error = new Error("This food has no associated restaurant");
        error.statusCode = 400;
        return next(error);
      }

      if (!restaurant) {
        restaurant = food.restaurant;
      } else if (restaurant._id.toString() !== food.restaurant._id.toString()) {
        const error = new Error(
          "You can only order from one restaurant at a time",
        );
        error.statusCode = 400;
        return next(error);
      }

      const selectedExtras = (item.extras || []).map((extra) => ({
        id: extra.id || extra._id,
        quantity: Number(extra.quantity ?? 1),
      }));

      const priceDetails = calculateOrderPrice({
        food,
        portionName: item.portion,
        selectedExtras,
        quantity,
        tip: 0,
        deliveryFee: 0,
      });

      itemsSubtotal += priceDetails.foodSubtotal;

      formattedAllItems.push({
        name: food.name,
        portions: item.portion,
        spiceLevel: item.spice,
        note: item.note,
        extraItems: priceDetails.extras.map((extra) => ({
          item: extra.name,
          price: extra.price,
          quantity: extra.quantity,
        })),
        price: priceDetails.singleFoodTotal,
        quantity,
      });
    }

    const deliveryFee =
      orderType === "Pickup" ? 0 : Number(restaurant.deliveryFee ?? 0);

    if (!Number.isFinite(deliveryFee) || deliveryFee < 0) {
      const error = new Error("Invalid restaurant delivery fee");
      error.statusCode = 400;
      return next(error);
    }

    const finalTotal = itemsSubtotal + tipAmount + deliveryFee;

    const createOrder = await Order.create({
      customer: user._id,
      restaurant: restaurant._id,
      items: formattedAllItems,
      totalAmount: finalTotal,
      orderType,
      payment,
      tip: String(tipAmount),
      when,
      address: orderType === "Delivery" ? address : undefined,
      note,
    });

    user.orders.push(createOrder._id);
    restaurant.orders.push(createOrder._id);
   await user.save({ validateBeforeSave: false }),
   await restaurant.save({ validateBeforeSave: false })

    return successMsg(
      res,
      {
        order: createOrder,
        priceDetails: {
          itemsSubtotal,
          tip: tipAmount,
          deliveryFee,
          finalTotal,
        },
      },
      "Order sent successfully",
      201,
    );
  } catch (error) {
    return next(error);
  }
}

async function orders(req, res, next) {
  try {
    const orders = await Order.find();

    if (!orders) {
      const error = new Error("Orders not found");
      error.statusCode = 404;
      return next(error);
    }

    return successMsg(res, orders, "Orders fetched successfully", 200);
  } catch (error) {
    return next(error);
  }
}

async function orderById(req, res, next) {
  try {
    const orderId = req.params.id;

    const matchedOrder = await Order.findOne({ _id: orderId });

    if (!matchedOrder) {
      const error = new Error("Requested order not found");
      error.statusCode = 404;
      return next(error);
    }

    return successMsg(res, matchedOrder, "Order found", 200);
  } catch (error) {
    return next(error);
  }
}

// TODO: UPDATE ORDER
async function updateOrder(req, res, next) {
  try {
    if (!req.body) {
      const error = new Error("Request is empty");
      error.statusCode = 400;
      return next(error);
    }

    const orderId = req.params.id;

    const isOrderMatching = await Order.findById({ _id: orderId });

    if (isOrderMatching === -1 || !isOrderMatching) {
      const error = new Error("Order not found");
      error.statusCode = 409;
      return next(error);
    }

    const updateOrder = await Order.findByIdAndUpdate(
      orderId,
      { ...req.body },
      { new: true, runValidator: true },
    );

    if (!updateOrder) {
      const error = new Error("Order not found to update");
      error.statusCode = 404;
      return next(error);
    }

    return successMsg(res, updateOrder, "Order updated successfully", 200);
  } catch (error) {
    return next(error);
  }
}

//TODO: REMOVE ORDER
async function cancelOrder(req, res, next) {
  try {
    const orderId = req.params.id;

    return successMsg(res, orders[removeOrder], "Order cancelled", 200);
  } catch (error) {
    return next(error);
  }
}

module.exports = { setOrders, orders, orderById, updateOrder, cancelOrder };
