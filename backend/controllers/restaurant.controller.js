const Restaurant = require("../models/restaurants.model");
const { successMsg } = require("../utils/response.util");

async function saveRestaurant(req, res, next) {
  try {
    const {
      name,
      phone,
      email,
      description,
      logo,
      category,
      openingHours,
      address,
      city,
      minPrice,
      status,
      deliveryFee,
      minPreparationTime,
      businessLicenseNumber,
      isAgreedToTheConditions,
    } = req.body;

    const restaurantOwner = req.owner._id;

    if (!restaurantOwner) {
      const error = new Error(
        "Not authorized, owner not found for this restaurant",
      );
      error.statusCode = 401;
      return next(error);
    }

    const isRestaurantAlreadyExist = await Restaurant.findOne({
      owner: restaurantOwner,
      name: name,
    });

    if (isRestaurantAlreadyExist) {
      const error = new Error("This restaurant is already registered");
      error.statusCode = 409;
      return next(error);
    }

    const newRestaurant = await Restaurant.create({
      name,
      phone,
      email,
      description,
      logo,
      category,
      openingHours,
      address,
      city,
      minPrice,
      status,
      owner: restaurantOwner,
      deliveryFee,
      minPreparationTime,
      businessLicenseNumber,
      isAgreedToTheConditions,
    });

    if (!newRestaurant) {
      const error = new Error("Restaurant not registered, please try again");
      error.statusCode = 400;
      return next(error);
    }

    return successMsg(
      res,
      newRestaurant,
      "Restaurant registered successfully",
      201,
    );
  } catch (error) {
    return next(error);
  }
}

async function getAllRestaurants(req, res, next) {
  try {
    const ownerId = req.owner._id;

    if (!ownerId) {
      const error = new Error("Not authorized, owner not found");
      error.statusCode = 401;
      return next(error);
    }

    const restaurants = await Restaurant.find({ owner: ownerId });

    if (restaurants.length === 0) {
      const error = new Error("No restaurant were found");
      error.statusCode = 404;
      return next(error);
    }

    return successMsg(
      res,
      restaurants,
      "Restaurants fetched successfully",
      200,
    );
  } catch (error) {
    return next(error);
  }
}

async function getRestaurantById(req, res, next) {
  try {
    const restaurantId = req.params.id;
    const ownerId = req.owner._id

    if(!restaurantId || !ownerId) {
      const error = new Error("Something went wrong with request, please try again")
      error.statusCode = 400
      return next(error)
    }

    const restaurant = await Restaurant.findOne({
      _id: restaurantId,
      owner: ownerId
    })

    if(!restaurant) {
      const error = new Error("Restaurant not found, please try again")
      error.statusCode = 404
      return next(error)
    }

    return successMsg(res, restaurant, "Restaurant fetched successfully", 200)
    
  } catch (error) {
    return next(error)
  }
}

async function removeRestaurant(req, res, next) {
  try {
    const restaurantId = req.params.id;
    const ownerId = req.owner._id

    if(!ownerId) {
      const error = new Error("Not authorized, owner not found")
      error.statusCode = 401
      return next(error)
    }

    const restaurant = await Restaurant.findOne({
      _id: restaurantId,
      owner: ownerId
    })

    if(!restaurant) {
      const error = new Error("Restaurant not found")
      error.statusCode = 404
      return next(error) 
    }

    await restaurant.deleteOne()

    return successMsg(res, {}, "Restaurant removed successfully", 200)
  } catch (error) {
    return next(error);
  }
}

//TODO: create an update function for restaurant

module.exports = {
  saveRestaurant,
  getAllRestaurants,
  getRestaurantById,
  removeRestaurant,
};
