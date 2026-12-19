const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const ownerSchema = new mongoose.Schema(
  {
    googleId: {
      type: String,
      required: function () {
        return this.authProvider === "google";
      },
      unique: true,
      sparse: true,
      default: undefined,
    },
    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: function () {
        return this.authProvider === "local";
      },
      unique: true,
    },
    password: {
      type: String,
      required: function () {
        return this.authProvider === "local";
      },
    },
    avatar: {
      type: String,
    },
    refreshToken: {
      type: String,
    },
    role: {
      type: String,
      enum: ["admin", "restaurantOwner"],
      default: "restaurantOwner",
    },
  },
  { timestamps: true },
);

// hash password
ownerSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 12);
});

// check password
ownerSchema.methods.isPasswordCorrect = async function (password) {
  if (!this.password) return false;
  return await bcrypt.compare(password, this.password);
};

// Generate access and refresh tokens
ownerSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      id: this._id,
      email: this.email,
      phone: this.phone,
    },
    process.env.JWT_ACCESS_TOKEN,
    {
      expiresIn: "1d",
    },
  );
};

const Owner = mongoose.model("Owner", ownerSchema);

module.exports = Owner;
