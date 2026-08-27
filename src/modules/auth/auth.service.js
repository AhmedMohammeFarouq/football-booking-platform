import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../users/user.model.js";
import { sendEmail } from "../../services/email.service.js";
export const registerUser = async (data) => {

  const { name, email, password, phone, role } = data;

  // Check if email already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    phone,
    role
  });

  // sand massage

  await sendEmail({
    to: user.email,
    subject: "Welcome to Football Booking Platform",
    text: `Hello ${user.name},

Welcome to Football Booking Platform.

Your account has been created successfully.

Your role: ${user.role}

Thank you for joining us.`
  });


  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role
  };
};

export const loginUser = async (data) => {
  const { email, password } = data;

  // Find user
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Check account status
  if (!user.isActive) {
    throw new Error("Account is inactive");
  }

  // Compare password
  const isPasswordCorrect = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new Error("Invalid email or password");
  }

  // Create JWT
  const token = jwt.sign(
    {
      userId: user._id
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d"
    }
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role
    }
  };
};

export const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  // Generate random token
  const resetToken = crypto.randomBytes(32).toString("hex");

  // Save token in database
  user.resetPasswordToken = resetToken;

  // Token expires after 15 minutes
  user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

  await user.save();

  await sendEmail({
    to: user.email,
    subject: "Reset Your Password",
    text: `Hello ${user.name},

You requested to reset your password.

Your reset token is:

${resetToken}

This token will expire in 15 minutes.

If you did not request this, please ignore this email.`
  });

  // return resetToken;
  return true;
};
export const resetPassword = async (resetToken, newPassword) => {
  const user = await User.findOne({
    resetPasswordToken: resetToken,
    resetPasswordExpires: {
      $gt: Date.now()
    }
  });

  if (!user) {
    throw new Error("Invalid or expired reset token");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  user.password = hashedPassword;

  user.resetPasswordToken = null;
  user.resetPasswordExpires = null;

  await user.save();

  return true;
};