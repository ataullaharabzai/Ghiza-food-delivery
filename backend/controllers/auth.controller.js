const bcrypt = require("bcryptjs");
const { successMsg } = require("../utils/response.util");
const User = require("../models/auth.models");
const uploadFileToCloudinary = require("../utils/cloudinary");
const { default: normalizePhone } = require("../utils/normalizePhone");

// reuseable function for generating access and refresh tokens
const generateAccessAndRefreshToken = async (userId) => {
  const user = await User.findById(userId);

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  user.accessToken = accessToken;
  user.save({ validateBeforeSave: false });

  return { accessToken, refreshToken };
};

// register or login throw Google OAuth (Passport.js)
async function googleRedirect(req, res, _) {
  try {
    const userId = req.user._id;

    const { accessToken, refreshToken } =
      await generateAccessAndRefreshToken(userId);

    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    };

    res
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options);
    return res.redirect("http://localhost:5174/home");
  } catch (error) {
    return res.redirect("http://localhost:5174/login");
  }
}

async function userRegister(req, res, next) {
  try {
    const { name, email, password, phone, role } = req.body;

    // error on empty fields
    if ([name, email, password, phone].some((field) => field?.trim() === "")) {
      const error = new Error("Fields are required");
      error.statusCode = 400;
      return next(error);
    }

    //TODO: convert email to lowercase

    const normalizedPhone = normalizePhone(phone);

    // check duplicate user
    const isUserAlreadyExist = await User.findOne({
      $or: [{ email }, { phone: normalizedPhone }],
    });

    if (isUserAlreadyExist) {
      const error = new Error(
        "User with this email or phone number already exist",
      );
      error.statusCode = 409;
      return next(error);
    }

    // create a new user (new entry)
    const newUser = await User.create({
      // avatar: profileImage.url,
      // coverImage: coverImage?.url || "",
      name: name,
      email: email,
      password: password,
      phone: normalizedPhone,
      role: role,
      authProvider: "local",
    });

    // tokens
    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
      newUser._id,
    );

    // take the newly registered user and send it to user without password
    const storedUser = await User.findById(newUser._id).select(
      "-password -refreshToken",
    );

    if (!storedUser) {
      const error = new Error("Internal server error while registering user");
      error.statusCode = 500;
      return next(error);
    }

    const options = {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    };

    // store the token in cookies
    res
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options);

    // send the response to the user
    return successMsg(res, storedUser, "User registered successfully", 201);
  } catch (error) {
    return next(error);
  }
}

async function activeUser(req, res, next) {
  try {
    return res.status(200).json({
      success: true,
      message: "User found",
      user: req.user,
    });
  } catch (error) {
    return next(error);
  }
}

async function loginUser(req, res, next) {
  try {
    const { identifier, password } = req.body;

    // console.log(identifier)
    // console.log(password)

    if (!identifier || !password) {
      const error = new Error("Email/phone number and password is required");
      error.statusCode = 400;
      return next(error);
    }

    // find user based on email or phone
    const user = await User.findOne({
      $or: [{ phone: normalizePhone(identifier) }, { email: identifier }],
    });

    if (!user) {
      const error = new Error(`User not exist with this phone number or email`);
      error.statusCode = 401;
      return next(error);
    }

    // check and compare password
    const isPasswordValid = await user.isPasswordCorrect(password);

    if (!isPasswordValid) {
      const error = new Error("Invalid phone number or password");
      error.statusCode = 401;
      return next(error);
    }

    // tokens
    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
      user._id,
    );

    const options = {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    };

    // sent tokens to cookies
    res
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options);

    // avoid sending hash password and refresh token to user
    const loggedInUser = await User.findById(user._id).select(
      "-password -refreshToken",
    );

    return successMsg(res, loggedInUser, "Login Successfully", 200);
  } catch (error) {
    return next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    let { name, email, phone, password } = req.body;

    if (password) {
      password = await bcrypt.hash(password, 12);
    }

    const normalizedPhone = normalizePhone(phone);

    //FIXME: When a user is updating the email or phone number it should check, if email or phone already taken by another user
    const isUserAlreadyExist = await User.findOne({
      $or: [{ phone: normalizedPhone }],
    });

    if (isUserAlreadyExist) {
      const error = new Error(
        "We couldn't verify this phone number. Please check the number or try a different one.",
      );
      error.statusCode = 409;
      return next(error);
    }

    const updates = {};
    if (name) updates.name = name.trim();
    if (email) updates.email = email.trim();
    if (phone) updates.phone = normalizedPhone;
    if (password) updates.password = password;

    const updateUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: updates,
      },
      {
        new: true,
      },
    ).select("-password -refreshToken");

    if (!updateUser) {
      const error = new Error("User not found.");
      error.statusCode = 404;
      return next(error);
    }

    return successMsg(res, updates, "User updated successfully", 200);
  } catch (error) {
    return next(error);
  }
}

async function logout(req, res, next) {
  try {
    await User.findByIdAndUpdate(
      req.user._id,
      {
        $unset: {
          refreshToken: 1,
        },
      },
      {
        new: true,
      },
    );

    const options = {
      httpOnly: true,
      secure: false,
    };

    res
      .clearCookie("accessToken", options)
      .clearCookie("refreshToken", options);

    return successMsg(res, null, "Logged Out successfully", 200);
  } catch (error) {
    return next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const userId = req.user._id;

    await User.findByIdAndDelete(userId);

    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    };

    res
      .clearCookie("accessToken", process.env.JWT_ACCESS_TOKEN, options)
      .clearCookie("refreshToken", process.env.JWT_REFRESH_TOKEN);

    return successMsg(res, null, "Account deleted", 200);
  } catch (error) {
    return next(error);
  }
}

async function changeCurrentPassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;

    const userId = req.user._id;

    const user = await User.findById(userId);

    if (!user) {
      const error = new Error("Not authorized, user not found");
      error.statusCode = 401;
      return next(error);
    }

    if (!newPassword) {
      const error = new Error("New password is required");
      error.statusCode = 400;
      return next(error);
    }

    if (user.authProvider === "local") {
      if (!currentPassword) {
        const error = new Error("Current password is incorrect or required");
        error.statusCode = 400;
        return next(error);
      }
      const isPasswordValid = await user.isPasswordCorrect(currentPassword);
      console.log(isPasswordValid);

      if (!isPasswordValid) {
        const error = new Error("Invalid password, please check your password");
        error.statusCode = 401;
        return next(error);
      }
    }

    user.password = newPassword;

    if (user.password || user.authProvider === "google") {
      user.authProvider = "local";
    }

    await user.save({ validateBeforeSave: false });
    return successMsg(res, {}, "Password changed successfully", 200);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  userRegister,
  loginUser,
  updateUser,
  deleteUser,
  logout,
  activeUser,
  googleRedirect,
  changeCurrentPassword,
};
