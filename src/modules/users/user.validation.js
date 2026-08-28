export const userIdValidation = (data) => {
    const errors = [];

    if (!data.id) {
        errors.push("User ID is required");
        return errors;
    }

    if (!/^[0-9a-fA-F]{24}$/.test(data.id)) {
        errors.push("Invalid User ID");
    }

    return errors;
};

export const updateProfileValidation = (data) => {
    const errors = [];

    if (
        data.name === undefined &&
        data.phone === undefined &&
        data.profileImage === undefined
    ) {
        errors.push("At least one field is required");
        return errors;
    }

    if (data.name !== undefined) {
        if (typeof data.name !== "string") {
            errors.push("Name must be a string");
        } else if (data.name.trim().length < 2) {
            errors.push("Name must be at least 2 characters");
        } else if (data.name.trim().length > 50) {
            errors.push("Name cannot exceed 50 characters");
        }
    }

    if (data.phone !== undefined) {
        if (!/^(01)[0-9]{9}$/.test(data.phone)) {
            errors.push("Please enter a valid Egyptian phone number");
        }
    }

    if (data.profileImage !== undefined) {
        if (
            data.profileImage !== null &&
            typeof data.profileImage !== "string"
        ) {
            errors.push("Profile image must be a string or null");
        }
    }

    return errors;
};