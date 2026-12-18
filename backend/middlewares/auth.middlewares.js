const jwt = require("jsonwebtoken");
const User = require("../models/auth.models");

async function isAuthenticated(req, _, next) {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      const error = new Error("Not authorized, token not found");
      error.statusCode = 401;
      return next(error);
    }

    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN);

    const user = await User.findById(decoded.id); 

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      return next(error);
    }

    req.user = user;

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

module.exports = isAuthenticated
