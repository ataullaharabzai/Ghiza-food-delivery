const { nanoid } = require("nanoid");
const foodModel = require("../../model/food.model");
async function createFood(req, res) {
    try {
        const { roleID, name, price, desc, rating, restaurant } = req.body;

        if (!roleID || !name) {
            return res.status(400).json({
                message: "roleID and name are required",
            });
        }

        const isFoodExist = await foodModel.findOne({roleID});

        if (isFoodExist) {
            return res.status(409).json({
                message: "Food already exists",
            });
        }

        const newFood = await foodModel.create({
            id: nanoid(),
            roleID,
            name,
            price,
            desc,
            rating,
            restaurant,
            avatar: req.file? `/Backend-ghiza/Backend/cmdDb/foodImages/${req.file.filename}`
                : null,
        });

        return res.status(201).json({
            message: "Food created successfully",
            newFood,
        });
    } catch (error) {
        console.error("Create food error:", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
}

async function getFoods(req, res) {
    try {
        const allPopularFoods = await foodModel.find();

        return res.status(200).json({
            message: "Foods fetched successfully",
            foods: allPopularFoods,
        });
    } catch (error) {
        console.error("Get foods error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

async function getFood(req, res) {
    try {
        const { foodId } = req.params;
        const allPopularFoods = await findOne({id:foodId});

        const food = allPopularFoods.find((f) => f.id === foodId);

        if (!food) {
            return res.status(404).json({
                message: "Food not found",
            });
        } 

        return res.status(200).json({
            message: "Food fetched successfully",
            food,
        });
    } catch (error) {
        console.error("Get food error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

module.exports = { createFood, getFoods, getFood };
