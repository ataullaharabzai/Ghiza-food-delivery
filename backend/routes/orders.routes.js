const express = require("express");
const orderController = require("../controllers/orders.controller");
const isAuthenticated = require("../middlewares/auth.middlewares");
const { upload } = require("../middlewares/multer.middleware");

const router = express.Router();

router.post(
  "/orders",
  isAuthenticated,
  upload.single("avatar"),
  orderController.setOrders,
);
router.get("/orders", isAuthenticated, orderController.orders);
router.get("/order/:id", isAuthenticated, orderController.orderById);
router.patch("/orders/:id", isAuthenticated, orderController.updateOrder);
router.delete("/orders/:id", isAuthenticated, orderController.cancelOrder);

module.exports = router;    
