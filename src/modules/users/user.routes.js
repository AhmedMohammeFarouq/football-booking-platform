import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";
import allowRoles from "../../middlewares/role.middleware.js";
import * as userController from "./user.controller.js";
import { validate } from "../../middlewares/validation.middleware.js";
import { userIdValidation, updateProfileValidation } from "./user.validation.js";
import upload from "../../middlewares/upload.middleware.js";
const router = express.Router();

router.get(
    "/me",
    authMiddleware,
    (req, res) => {
        res.json({
            success: true,
            message: "Authenticated successfully",
            user: req.user
        });
    }
);


router.get(
    "/owner-test",
    authMiddleware,
    allowRoles("customer", "owner"),
    (req, res) => {
        res.json({
            success: true,
            message: "You are an owner",
            user: {
                id: req.user._id,
                name: req.user.name,
                role: req.user.role
            }
        });
    }
);
router.get(
    "/profile",
    authMiddleware,
    userController.getProfileController
);

router.put(
    "/profile",
    authMiddleware,
    upload.single("image"),
    validate(updateProfileValidation),
    userController.updateProfileController
);

router.get(
    "/:id",
    authMiddleware,
    validate(userIdValidation, "params"),
    userController.getUserByIdController
);
router.delete(
    "/:id",
    authMiddleware,
    validate(userIdValidation, "params"),
    userController.deleteUserController
);
export default router;

