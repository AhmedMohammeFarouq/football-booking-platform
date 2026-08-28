import * as userService from "./user.service.js";

export const getProfileController = async (req, res, next) => {
    try {
        const user = await userService.getProfile(req.user._id);

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};
export const getUserByIdController = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

export const updateProfileController = async (req, res, next) => {
    try {
        const user = await userService.updateProfile(
            req.user._id,
            req.body,
            req.file
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};
export const deleteUserController = async (req, res, next) => {
    try {
        if (req.user._id.toString() !== req.params.id) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own account"
            });
        }

        await userService.deleteUser(req.params.id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};