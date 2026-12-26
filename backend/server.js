require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoute = require("./routes/auth.routes");
const restaurantRoute = require("./routes/restaurants.routes");
const foodRoute = require("./routes/food.routes");
const favoriteRoute = require("./routes/favoriteFoods.routes");
const orderRoute = require("./routes/orders.routes");
const filesRoutes = require("./routes/files.routes");
const addressRoute = require("./routes/address.routes");
const ownerRoute = require("./routes/restaurantOwner.routes");
const errorMsg = require("./middlewares/error.middleware");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");
const passport = require("./config/passport");
const session = require("express-session");

const PORT = process.env.PORT;
const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
connectDB();

// Session setup
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);

// Passport setup
app.use(passport.initialize());
app.use(passport.session());

// APIs
app.use("/api/auth", authRoute); // Users API
app.use("/api/restaurant", restaurantRoute); // Restaurants API
app.use("/api/food", foodRoute); // Foods API
app.use("/api/favorite", favoriteRoute); //Favorite API
app.use("/api/order", orderRoute); // Order API
app.use("/api/files", filesRoutes); // Order API
app.use("/api/addresses", addressRoute); // Address API
app.use("/api/owner", ownerRoute); // Restaurant owner API

app.use(errorMsg); // Centralized error message
module.exports = app;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
