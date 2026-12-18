const orderModel = require("../../model/orders.model");

async function getPayouts(req, res) {
  try {
    const orders = await orderModel.find().sort({ createdAt: -1 });

    // Group orders by Month + Year (or customize by week)
    const grouped = {};

    orders.forEach((order) => {
      const date = new Date(order.createdAt);
      const period = date.toLocaleString("en-US", { month: "short", year: "numeric" }); // e.g., "Dec 2026"

      // Extract numeric value from total (in case it's stored as "AFN 500" or 500)
      const amount = Number(String(order.total).replace(/[^0-9.-]+/g, "")) || 0;

      if (!grouped[period]) {
        grouped[period] = {
          id: period,
          period,
          grossNum: 0,
          status: period === new Date().toLocaleString("en-US", { month: "short", year: "numeric" }) 
            ? "Scheduled" 
            : "Paid",
        };
      }

      grouped[period].grossNum += amount;
    });

    // Calculate 20% fee and Net payout
    const payouts = Object.values(grouped).map((item) => {
      const feeNum = item.grossNum * 0.2;
      const netNum = item.grossNum - feeNum;

      return {
        id: item.id,
        period: item.period,
        gross: `AFN ${item.grossNum.toLocaleString()}`,
        platformfee: `AFN ${feeNum.toLocaleString()}`,
        net: `AFN ${netNum.toLocaleString()}`,
        status: item.status,
      };
    });

    // Calculate next scheduled payout for the top banner
    const scheduled = payouts.find((p) => p.status === "Scheduled");
    const nextPayoutAmount = scheduled ? scheduled.net : "AFN 0";

    return res.status(200).json({
      success: true,
      nextPayoutAmount,
      payouts,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Failed to calculate payouts",
    });
  }
}

module.exports = { getPayouts };
