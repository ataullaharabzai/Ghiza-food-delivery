const orderModel = require("../../model/orders.model");

async function saveOrder(req, res) {
    try {
        const { orderCode, customer, item, payment, total, desc } = req.body;
        if (!orderCode || !customer || !item || !payment || !total === null || !total === undefined || !desc) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"

            });
        }

        const newOrder = await orderModel.create({
            orderCode,
            customer,
            item,
            payment,
            total,
            desc
        })

        return res.status(201).json({
            message: "accept user successfully",
            newOrder
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to save order"
        })
    }
}

// Get orders
async function getOrders(req, res) {
    try {
        const orders = await orderModel.find().sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            orders
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to receive orders"
        });
    }
}

module.exports = { saveOrder, getOrders };