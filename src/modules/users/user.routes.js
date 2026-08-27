import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";
import allowRoles from "../../middlewares/role.middleware.js";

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

export default router;