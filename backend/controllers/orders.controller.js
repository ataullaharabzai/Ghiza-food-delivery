const { successMsg } = require("../utils/response.util");
const User = require("../models/auth.model");
const Order = require("../models/order.model");


async function setOrders(req, res, next) {
  try {
    const { items, orderType, when, note, tip, unitPrice, payment, address } = req.body;
    console.log(req.body);

    const user = await User.findById(req.user._id);

    if (!user) {
      const error = new Error("Not authorized, user not found");
      error.statusCode = 401;
      return next(error);
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      const error = new Error("Order must contain at least one item.");
      error.statusCode = 400;
      return next(error);
    }

    // TODO: Add calculation out of setOrder function in another function for clean code
    //       when is coming as a string, it should be real date
    //       the orderType is when pickup it should be real date also

    const formattedItems = items.map((item) => ({
      name: item.name,
      portions: item.portion,
      spiceLevel: item.spice,
      note: item.note,
      extraItems: item.extras || [],
      price: item.unitPrice ?? item.price,
      quantity: item.quantity,
    }));

    const createOrder = await Order.create({
      customer: user,
      items: formattedItems,
      totalAmount: Number(unitPrice),
      orderType,
      payment,
      tip: String(tip),
      when,
      address: address || undefined,
      note
    });

    if (!createOrder) {
      const error = new Error(
        "Something went wrong while sending the order, pleas try again",
      );
      error.statusCode = 400;
      return next(error);
    }

    user.orders.push(createOrder._id);
    await user.save({ validateBeforeSave: false });

    return successMsg(res, createOrder, "Order send successfully", 201);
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
