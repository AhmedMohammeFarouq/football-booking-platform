import { Router } from "express";
const router = Router();

import * as authController from "./auth.controller.js";
import { validate } from "../../middlewares/validation.middleware.js";
import { registerValidation } from "./auth.validation.js";
import { loginValidation } from "./auth.validation.js";
import { forgotPasswordValidation } from "./auth.validation.js";
import { resetPasswordValidation } from "./auth.validation.js";

router.post(
  "/register",
  validate(registerValidation),
  authController.register
);
router.post(
  "/login",
  validate(loginValidation),
  authController.login
);

router.post(
  "/forgot-password",
  validate(forgotPasswordValidation),
  authController.forgotPasswordController
);

router.post(
  "/reset-password",
  validate(resetPasswordValidation),
  authController.resetPasswordController
);
export default router;