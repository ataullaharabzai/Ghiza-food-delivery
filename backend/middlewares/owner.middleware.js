const jwt = require("jsonwebtoken");
const Owner = require("../models/restaurantOwner.model");

async function isOwnerAuthenticated(req, _, next) {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      const error = new Error("Not authorized, token not found");
      error.statusCode = 401;
      return next(error);
    }

    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN);

    const owner = await Owner.findById(decoded.id); 

    if (!owner) {
      const error = new Error("Owner not found");
      error.statusCode = 404;
      return next(error);
    }

    req.owner = owner;

    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      error.statusCode = 401;
      error.message = "Invalid or expired token";
    }

    return next(error)
  }
}

module.exports = isOwnerAuthenticated
