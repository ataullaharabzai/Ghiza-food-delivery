const {nanoid} = require("nanoid");
const itemModel = require("../../model/menu.model");
async function addItem(req, res) {
  try {
    const { section, itemName, desc, price, status, inStock = true } = req.body;
    
    const roleID = req.user?.roleID || "admin-default";

    if (!itemName) {
      return res.status(400).json({
        message: "Item name is required",
      });
    }

    const isItemAlreadyExist = await itemModel.findOne({ itemName });
    if (isItemAlreadyExist) {
      return res.status(409).json({
        message: "Item Already Exist",
        isItemAlreadyExist,
      });
    }

    const newItem = await itemModel.create({
      id: nanoid(),
      roleID,
      section,
      itemName,
      desc,
      price,
      status,
      inStock,
    });

    return res.status(200).json({
      message: "item added successfully",
      newItem,
    });
  } catch (error) {
    console.error("Create item error:", error);
    return res.status(500).json({
      message: "Internal server error add item",
      error: error.message,
    });
  }
}


async function getItems(req, res) {
    try {
        const allItems = await itemModel.find();
            return res.status(200).json({
            message: "items fetched successfully",
            items: allItems,
        });

        
    } catch (error) {
        console.error("Get Items error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

async function getItemById(req, res) {
  try {
    const { itemID } = req.params;
    const item = await itemModel.findOne({ id: itemID });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json({
      message: "Item fetched successfully",
      item,
    });
  } catch (error) {
    console.error("Get item error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}


module.exports = {addItem, getItems, getItemById};