import User from "./user.model.js";

export const getProfile = async (userId) => {
  const user = await User.findById(userId).select(
    "-password -resetPasswordToken -resetPasswordExpires"
  );

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

export const getUserById = async (userId) => {
  const user = await User.findById(userId).select(
    "-password -resetPasswordToken -resetPasswordExpires"
  );

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

export const updateProfile = async (userId, data) => {
  const allowedData = {};

  if (data.name !== undefined) {
    allowedData.name = data.name.trim();
  }

  if (data.phone !== undefined) {
    allowedData.phone = data.phone;
  }

  if (data.profileImage !== undefined) {
    allowedData.profileImage = data.profileImage;
  }

  const user = await User.findByIdAndUpdate(
    userId,
    allowedData,
    {
      new: true,
      runValidators: true
    }
  ).select(
    "-password -resetPasswordToken -resetPasswordExpires"
  );

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

export const deleteUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  await User.findByIdAndDelete(userId);

  return true;
};