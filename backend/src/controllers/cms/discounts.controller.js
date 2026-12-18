const Discounts = require("../../model/discounts.model");


async function createDiscount(req, res) {
  try {
    const { code, discount_type, val, cap, date, live } = req.body;

    if (!code || val === undefined || cap === undefined || !date) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingCode = await Discounts.findOne({
      code: code.trim().toUpperCase(),
    });

    if (existingCode) {
      return res.status(409).json({
        error: "Conflict",
        message: "This discount code already exists",
      });
    }

    const newDiscount = await Discounts.create({
      code,
      discount_type,
      val: Number(val),
      cap: Number(cap),
      date,
      live: live !== undefined ? live : true,
    });

    return res.status(201).json({
      message: "Discount code created successfully",
      discount: newDiscount,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ 
      message: "Internal server error" 
    });
  }
}

async function getDiscounts(req, res) {
  try {
    const discounts = await Discounts.find().sort({ createdAt: -1 });
    return res.status(200).json({ discounts });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}


async function toggleLiveStatus(req, res) {
  try {
    const { id } = req.params;
    const discount = await Discounts.findById(id);

    if (!discount) {
      return res.status(404).json({ 
        message: "Discount code not found" 
      });
    }

    discount.live = typeof req.body.live === "boolean" ? req.body.live : !discount.live;

    await discount.save();

    return res.status(200).json({
      message: "Discount status updated",
      discount,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ 
      message: "Internal server error" 
    });
  }
}

module.exports = {getDiscounts, createDiscount, toggleLiveStatus,};
