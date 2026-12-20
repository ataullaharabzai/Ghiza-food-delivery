const { successMsg } = require("../utils/response.util");
const Food = require("../models/food.model");
const Restaurant = require("../models/restaurants.model");

async function setFood(req, res, next) {
  try {
    const { name, basePrice, description, portions, extraItems } = req.body;

    if (
      !name?.trim() ||
      basePrice === undefined ||
      basePrice === null ||
      !description?.trim() ||
      !Array.isArray(portions) ||
      !Array.isArray(extraItems) ||
      portions.length === 0 ||
      extraItems.length === 0
    ) {
      const error = new Error("Please fill all the information above");
      error.statusCode = 400;
      return next(error);
    }

    //TODO: add cloudinary for food avatar

    const restaurant = await Restaurant.findOne({
      owner: req.owner._id,
    });

    if (!restaurant) {
      const error = new Error("Restaurant not found for registering this food");
      error.statusCode = 404;
      return next(error);
    }

    const isFoodAlreadyRegistered = await Food.findOne({
      name: name,
      restaurant: restaurant._id,
    });

    if (isFoodAlreadyRegistered) {
      const error = new Error(
        "This food is already exist, you can update it instead",
      );
      error.statusCode = 409;
      return next(error);
    }

    const newFood = await Food.create({
      name,
      description,
      portions,
      extraItems,
      restaurant: restaurant._id,
      basePrice,
    });

    return successMsg(res, newFood, "Food created successfully", 201);
  } catch (error) {
    return next(error);
  }
}

async function getAllFoods(req, res) {
  try {
    const filePath = path.join(__dirname, "../db/foods.json");
    const foodData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    const allPopularFoods = foodData.allPopularFoods;

    if (!allPopularFoods) {
      return res.status(404).json({
        message: "Foods not found",
      });
    }

    return successMsg(res, allPopularFoods, "Foods fetched successfully", 200);
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

async function getFoodById(req, res) {
  try {
    const foodId = req.params.id;

    const filePath = path.join(__dirname, "../db/foods.json");
    const foodData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    const allPopularFoods = foodData.allPopularFoods;

    const isFoodMatching = allPopularFoods.findIndex(
      (food) => food.id === foodId,
    );

    if (isFoodMatching === -1) {
      return res.status(404).json({
        message: "The food is not found",
      });
    }

    const foodMatched = allPopularFoods[isFoodMatching];

    return successMsg(res, foodMatched, "Food matched", 200);
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

async function removeFood(req, res, next) {
  try {
    const foodId = req.params.id;

    const filePath = path.join(__dirname, "../db/foods.json");
    const foodData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    let allPopularFoods = foodData.allPopularFoods;

    if (!allPopularFoods) {
      const error = new Error("Food not found");
      error.statusCode = 404;
      return next(error);
    }

    const removedFood = allPopularFoods.filter((food) => food.id !== foodId);

    allPopularFoods = removedFood;

    fs.writeFileSync(filePath, JSON.stringify({ allPopularFoods }, null, 2));

    return successMsg(res, allPopularFoods[removeFood], "Food removed", 200);
  } catch (error) {
    return next(error);
  }
}

module.exports = { setFood, getAllFoods, getFoodById, removeFood };
