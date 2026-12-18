const { successMsg } = require("../utils/response.util");
const User = require("../models/auth.models");
const uploadFileToCloudinary = require("../utils/cloudinary");

async function uploadProfileImage(req, res, next) {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      const error = new Error("Not authorized, user not found");
      error.statusCode = 401;
      return next(error);
    }

    // get the image from local file (temp)
    const profileImageLocalPath = req.file?.path;

    // upload file to cloudinary
    const profileImage = await uploadFileToCloudinary(profileImageLocalPath);

    if (!profileImage) {
      const error = new Error("Something went wrong, image not uploaded");
      error.statusCode = 400;
      return next(error);
    }

    const uploadedProfileImage = profileImage.url;

    user.avatar = uploadedProfileImage;
    user.save({ validateBeforeSave: false });

    return successMsg(
      res,
      uploadedProfileImage,
      "Image uploaded successfully",
      200,
    );
  } catch (error) {
    return next(error);
  }
}

// async function changeProfileImage(req, res, next) {
//   try {
//     const profileImageLocalPath = req.file?.path;
//     console.log(profileImageLocalPath);

//     if (!profileImageLocalPath) {
//       const error = new Error("Please upload your new image");
//       error.statusCode = 400;
//       return next(error);
//     }

//     const newProfileImage = await uploadFileToCloudinary(profileImageLocalPath);
//     console.log(newProfileImage);

//     if (!newProfileImage) {
//       const error = new Error("Something went wrong, please try again");
//       error.statusCode = 400;
//       return next(error);
//     }

//     const updateProfileImage = await User.findByIdAndUpdate(
//       req.user._id,
//       {
//         $set: { avatar: newProfileImage },
//       },
//       {
//         new: true,
//       },
//     );

//     if (!updateProfileImage) {
//       const error = new Error(
//         "Something went wrong while uploading image, please tyr again",
//       );
//       error.statusCode = 400;
//       return next(error);
//     }

//     return successMsg(
//       res,
//       updateProfileImage,
//       "Profile image changed successfully",
//       200,
//     );
//   } catch (error) {
//     return next(error);
//   }
// }

async function removeProfileImage(req, res, next) {
  try {
    const user = await User.findById(req.user._id)

    if(!user) {
      const error = new Error("Not authorized, user not found")
      error.statusCode = 401
      return next(error)
    }

    if(!user.avatar) {
      const error = new Error("No profile image found to remove")
      error.statusCode = 404
      return next(error)
    }

    user.avatar = null
    user.save({validateBeforeSave: false})

    return successMsg(res, {}, "Profile removed successfully", 200)

  } catch (error) {
    return next(error)
  }
}

module.exports = { uploadProfileImage, removeProfileImage };
