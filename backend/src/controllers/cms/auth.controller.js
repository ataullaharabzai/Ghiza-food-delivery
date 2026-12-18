const bcrypt = require("bcryptjs");
const userModel = require("../../model/user.model");
const jwt = require("jsonwebtoken");
async function createUser(req, res) {
  try {
    const { name, email, password, phone } = req.body || {};

    if (!name || !email || !password || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const isUserExist = await userModel.findOne({ email: email.trim() });
    if (isUserExist) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      name: name.trim(),
      email: email.trim(),
      password: hashPassword,
      phone: phone.trim(),
    });

    return res.status(201).json({
      message: "User created successfully",
      newUser: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
      },
    });
  } catch (error) {
    console.error("Signup Error:", error);
    return res.status(500).json({
      message: "Internal server error signup",
    });
  }
}


async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email   || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        error: "Not Found",
        message: "User Not Found",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        error: "Incorrect credential",
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
  { userID: user._id },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);
    return res.status(200).json({
      message: "Login successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

async function update(req, res) {
  try {
    const userId = req.params.id;
    const updates = { ...req.body };

    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    const updateUser = await userModel.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!updateUser) {
      return res.status(404).json({
        error: "No Matching",
        message: "User Not Matched",
      });
    }

    return res.status(200).json({
      message: "User Updated",
      updateUser,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}
async function logout(req, res) {
  try {
    return res.status(200).json({
      message: "Logout successfully",
    });
  } catch (error) {
    console.error("Logout Error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

module.exports = { createUser, login, update, logout };


