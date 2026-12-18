const Address = require("../models/address.model");
const { successMsg } = require("../utils/response.util");

async function addAddress(req, res, next) {
  try {
    const { location, street } = req.body;

    const user = req.user;

    if (!location || !street) {
      const error = new Error("Set your address, address is required");
      error.statusCode = 400;
      return next(error);
    }

    const isAddressAlreadySet = await Address.findOne({
      user: user._id,
      location,
    });

    if (isAddressAlreadySet) {
      const error = new Error(
        "Address already set, you can update it instead or set a new one",
      );
      error.statusCode = 400;
      return next(error);
    }

    const addresses = await Address.find({ user: user._id });

    const newAddress = await Address.create({
      location,
      street,
      isDefault: addresses.length === 0,
      user: user._id,
    });

    if (!newAddress) {
      const error = new Error("Something went wrong, address not created");
      error.statusCode = 400;
      return next(error);
    }

    return successMsg(res, newAddress, "Address created successfully", 201);
  } catch (error) {
    next(error);
  }
}

async function getAddress(req, res, next) {
  try {
    const user = req.user._id;

    if (!user) {
      const error = new Error("Not authorized, user not found");
      error.statusCode = 401;
      return next(error);
    }

    const addresses = await Address.find({ user: user });

    if (!addresses || addresses.length === 0) {
      const error = new Error(
        "No addresses were found, please set a new address",
      );
      error.statusCode = 404;
      return next(error);
    }

    return successMsg(res, addresses, "Addresses retrieved successfully", 200);
  } catch (error) {
    next(error);
  }
}

async function setDefaultAddress(req, res, next) {
  try {
    const addressId = req.params.id;

    const user = req.user._id;

    if (!user) {
      const error = new Error("Not authenticated, user not found");
      error.statusCode = 401;
      return next(error);
    }

    if (!addressId) {
      const error = new Error(
        "The address wan not found or it may no longer exist",
      );
      error.statusCode = 404;
      return next(error);
    }

    const address = await Address.findById(addressId);

    if (!address) {
      const error = new Error("Address not found or may not exist");
      error.statusCode = 404;
      return next(error);
    }

    const isAddressOwner = address.user === user;

    if (!isAddressOwner) {
      const error = new Error("Unknown, not authorized");
      error.statusCode = 403;
      return next(error);
    }

    await Address.updateMany({ user: user }, { $set: { isDefault: false } });

    await Address.findByIdAndUpdate(addressId, { $set: { isDefault: true } });

    return successMsg(res, address, "Address updated successfully", 200);
  } catch (error) {
    return next(error);
  }
}

async function removeAddress(req, res, next) {
  try {
    const addressId = req.params.id;

    const user = req.user._id;

    if (!user) {
      const error = new Error("Not authorized, user not found");
      error.statusCode = 401;
      return next(error);
    }

    if (!addressId) {
      const error = new Error("Address id is required, id not found");
      error.statusCode = 400;
      return next(error);
    }

    const address = await Address.findById(addressId);

    const isAddressOwner = address.user === user;

    if (!isAddressOwner) {
      const error = new Error("Unknown, not authorized");
      error.statusCode = 403;
      return next(error);
    }

    const deleteAddress = await Address.findByIdAndDelete(addressId);

    if (!deleteAddress) {
      const error = new Error("Address not found or may not exist to delete");
      error.statusCode = 404;
      return next(error);
    }

    return successMsg(res, {}, "Address deleted successfully", 200);
  } catch (error) {
    next(error);
  }
}

async function updateAddress(req, res, next) {
  try {
    const { editPlace, editStreet } = req.body;

    const addressId = req.params.id;
    const user = req.user._id;

    if (!editPlace || !editStreet) {
      const error = new Error("Enter your new address to update");
      error.statusCode = 400;
      return next(error);
    }

    if (!user) {
      const error = new Error("Not authorized, user not found");
      error.statusCode = 401;
      return next(error);
    }

    const address = await Address.findById(addressId);

    const isAddressOwner = address.user === user;

    if (!isAddressOwner) {
      const error = new Error("Unknown, not authorized");
      error.statusCode = 403;
      return next(error);
    }

    const updateAddress = await Address.findByIdAndUpdate(
      addressId,
      {
        $set: { location: editPlace, street: editStreet },
      },
      { new: true },
    );

    if (!updateAddress) {
      const error = new Error("Could not update the address, please try again");
      error.statusCode = 400;
      return next(error);
    }

    return successMsg(res, updateAddress, "Address updated successfully", 200);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  addAddress,
  getAddress,
  setDefaultAddress,
  removeAddress,
  updateAddress,
};
