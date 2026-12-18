const Payout = require("../../model/payout.model");

async function getPayouts(req, res) {
  try {
    const payouts = await Payout.find().sort({ createdAt: -1 });

    const scheduledPayout = await Payout.findOne({
      status: "Scheduled"
    }).sort({ createdAt: -1 });

    res.status(200).json({
      payouts,
      nextPayout: scheduledPayout? scheduledPayout.net: 0
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch payouts",
      error: error.message
    });
  }
}

async function addPayout(req, res) {
  try {
    const { period, gross, platformFee, status } = req.body;

    if (gross < platformFee) {
      return res.status(400).json({
        message: "Platform fee cannot exceed gross amount"
      });
    }

    const net = gross - platformFee;

    const payout = await Payout.create({
      period,
      gross,
      platformFee,
      net,
      status
    });

    res.status(201).json({
      message: "Payout created successfully",
      payout
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to create payout",
      error: error.message
    });
  }
}

module.exports = { getPayouts, addPayout};
