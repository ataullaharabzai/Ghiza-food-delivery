const { successMsg } = require("../utils/response.util");
const Food = require("../models/food.model");
const Restaurant = require("../models/restaurants.model");
const uploadFileToCloudinary = require("../utils/cloudinary");

async function setFood(req, res, next) {
  try {
    let { name, basePrice, description, portions, extraItems } = req.body;

    // if (
    //   !name?.trim() ||
    //   basePrice === undefined ||
    //   basePrice === null ||
    //   !description?.trim() ||
    //   !Array.isArray(portions) ||
    //   !Array.isArray(extraItems)
    // ) {
    //   const error = new Error("Please fill all the information above");
    //   error.statusCode = 400;
    //   return next(error);
    // }

    portions = JSON.parse(portions || "[]");
    extraItems = JSON.parse(extraItems || "[]");

    const foodImageLocalPath = req.file?.path;

    if (!foodImageLocalPath) {
      const error = new Error("Food image was not uploaded, tyr again");
      error.statusCode = 400;
      return next(error);
    }

    const foodImage = await uploadFileToCloudinary(foodImageLocalPath);

    if (!foodImage) {
      const error = new Error("Something went wrong, image not uploaded");
      error.statusCode = 400;
      return next(error);
    }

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
      avatar: foodImage.url,
    });

    return successMsg(res, newFood, "Food created successfully", 201);
  } catch (error) {
    return next(error);
  }
}

async function getAllFoods(req, res, next) {
  try {
    //TODO: uncomment this part when the approved done by admin in dashboard
    // const restaurants = await Restaurant.find({
    //   isVerified: "Approved"
    // })

    // const restaurantIds = restaurants.map((restaurant) => restaurant._id)

    const foods = await Food.find().populate(
      "restaurant",
      "name logo address phone",
    );

    if (foods.length === 0) {
      const error = new Error("Foods were not found, pleas try again");
      error.statusCode = 200;
      return next(error);
    }

    return successMsg(res, foods, "Foods fetched successfully", 200);
  } catch (error) {
    return next(error);
  }
}

async function getFoodById(req, res, next) {
  try {
    const foodId = req.params.id;

    const food = await Food.findById(foodId)
      .populate("restaurant", "name logo address phone")
      .populate("totalReviews");

    if (!food) {
      const error = new Error("Food was not found, please try again");
      error.statusCode = 200;
      return next(error);
    }

    return successMsg(res, food, "Food matched", 200);
  } catch (error) {
    return next(error);
  }
}

async function getAllFoodsForOwner(req, res, next) {
  try {
    const restaurant = await Restaurant.findOne({
      owner: req.owner._id,
    });

    const foods = await Food.find({
      restaurant: restaurant._id,
    });

    if (foods.length === 0) {
      const error = new Error("Foods were not found, pleas try again");
      error.statusCode = 200;
      return next(error);
    }

    return successMsg(res, foods, "Foods fetched successfully", 200);
  } catch (error) {
    return next(error);
  }
}

async function getFoodByIdForOwner(req, res, next) {
  try {
    const foodId = req.params.id;

    const restaurant = await Restaurant.findOne({ owner: req.owner._id });

    const food = await Food.findById({
      _id: foodId,
      restaurant: restaurant._id,
    });

    if (!food) {
      const error = new Error("Food was not found, please try again");
      error.statusCode = 200;
      return next(error);
    }

    return successMsg(res, food, "Food matched", 200);
  } catch (error) {
    return next(error);
  }
}

async function removeFood(req, res, next) {
  try {
    const foodId = req.params.id;

    const restaurant = await Restaurant.findOne({
      owner: req.owner._id,
    });

    const food = await Food.findOne({
      _id: foodId,
      restaurant: restaurant._id,
    });

    if (!food) {
      const error = new Error("food not found");
      error.statusCode = 404;
      return next(error);
    }

    await food.deleteOne();

    return successMsg(res, {}, "Food removed successfully", 200);
  } catch (error) {
    return next(error);
  }
}

async function updateFood(req, res, next) {
  try {
    const { name, basePrice, description, portions, extraItems } = req.body;

    const foodId = req.params.id;

    const updates = {};
    if (name) updates.name = name.trim();
    if (basePrice) updates.basePrice = basePrice;
    if (description) updates.description = description;
    if (portions) updates.portions = portions;
    if (extraItems) updates.extraItems = extraItems;

    const restaurant = await Restaurant.findOne({ owner: req.owner._id });

    const food = await Food.findById({
      _id: foodId,
      restaurant: restaurant._id,
    });

    const updatedFood = await Food.findByIdAndUpdate(
      food._id,
      {
        $set: updates,
      },
      {
        new: true,
      },
    );

    if (!updatedFood) {
      const error = new Error("Something went wrong, food not updated");
      error.statusCode = 400;
      return next(error);
    }

    return successMsg(res, updatedFood, "Food info updated successfully", 200);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  setFood,
  getAllFoods,
  getFoodById,
  removeFood,
  updateFood,
  getAllFoodsForOwner,
  getFoodByIdForOwner,
};
