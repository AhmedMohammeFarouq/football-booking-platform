import * as authService from "./auth.service.js";

export const register = async (req, res, next) => {
  try {

    const user = await authService.registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: user
    });

  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result
    });

  } catch (error) {
    next(error);
  }
};

export const forgotPasswordController = async (req, res, next) => {
  try {
    const { email } = req.body;

    const resetToken = await authService.forgotPassword(email);

    res.status(200).json({
      success: true,
      message: "Password reset token generated",
      resetToken
    });

  } catch (error) {
    next(error);
  }
};

export const resetPasswordController = async (req, res, next) => {
  try {
    const { resetToken, newPassword } = req.body;

    await authService.resetPassword(resetToken, newPassword);

    res.status(200).json({
      success: true, message: "Password reset successfully"
    });

  } catch (error) {
    next(error);
  }
};