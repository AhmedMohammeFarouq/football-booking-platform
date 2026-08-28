export const createFieldValidation = (data) => {
    const errors = [];

    if (!data.name) {
        errors.push("Field name is required");
    }

    if (!data.description) {
        errors.push("Description is required");
    }

    if (!data.location) {
        errors.push("Location is required");
    }

    if (!data.address) {
        errors.push("Address is required");
    }

    if (!data.city) {
        errors.push("City is required");
    }

    if (!data.phone) {
        errors.push("Phone is required");
    } else if (!/^(01)[0-9]{9}$/.test(data.phone)) {
        errors.push("Please enter a valid Egyptian phone number");
    }

    if (!data.fieldType) {
        errors.push("Field type is required");
    } else if (
        !["5-a-side", "7-a-side", "11-a-side"].includes(data.fieldType)
    ) {
        errors.push(
            "Field type must be 5-a-side, 7-a-side or 11-a-side"
        );
    }

    if (!data.size) {
        errors.push("Field size is required");
    }

    if (data.pricePerHour === undefined || data.pricePerHour === null) {
        errors.push("Price per hour is required");
    } else if (
        typeof data.pricePerHour !== "number" ||
        data.pricePerHour < 1
    ) {
        errors.push("Price per hour must be a number greater than 0");
    }

    if (!data.openingTime) {
        errors.push("Opening time is required");
    } else if (
        !/^([01]\d|2[0-3]):([0-5]\d)$/.test(data.openingTime)
    ) {
        errors.push("Opening time must be HH:mm");
    }

    if (!data.closingTime) {
        errors.push("Closing time is required");
    } else if (
        !/^([01]\d|2[0-3]):([0-5]\d)$/.test(data.closingTime)
    ) {
        errors.push("Closing time must be HH:mm");
    }


    if (data.sport !== undefined && data.sport !== "football") {
        errors.push("Sport must be football");
    }

    if (data.amenities !== undefined && !Array.isArray(data.amenities)) {
        errors.push("Amenities must be an array");
    }

    return errors;
};


export const updateFieldValidation = (data) => {
    const errors = [];

    if (data.name !== undefined) {
        if (typeof data.name !== "string") {
            errors.push("Field name must be a string");
        } else if (data.name.trim().length < 2) {
            errors.push("Field name must be at least 2 characters");
        } else if (data.name.trim().length > 100) {
            errors.push("Field name cannot exceed 100 characters");
        }
    }

    if (data.description !== undefined) {
        if (typeof data.description !== "string") {
            errors.push("Description must be a string");
        } else if (data.description.trim().length > 1000) {
            errors.push("Description cannot exceed 1000 characters");
        }
    }

    if (data.location !== undefined && typeof data.location !== "string") {
        errors.push("Location must be a string");
    }

    if (data.address !== undefined) {
        if (typeof data.address !== "string") {
            errors.push("Address must be a string");
        } else if (data.address.trim().length > 300) {
            errors.push("Address cannot exceed 300 characters");
        }
    }

    if (data.city !== undefined && typeof data.city !== "string") {
        errors.push("City must be a string");
    }

    if (data.phone !== undefined) {
        if (!/^(01)[0-9]{9}$/.test(data.phone)) {
            errors.push("Please enter a valid Egyptian phone number");
        }
    }

    if (data.fieldType !== undefined) {
        if (!["5-a-side", "7-a-side", "11-a-side"].includes(data.fieldType)) {
            errors.push(
                "Field type must be 5-a-side, 7-a-side or 11-a-side"
            );
        }
    }

    if (data.size !== undefined && typeof data.size !== "string") {
        errors.push("Field size must be a string");
    }

    if (data.pricePerHour !== undefined) {
        if (
            typeof data.pricePerHour !== "number" ||
            data.pricePerHour < 1
        ) {
            errors.push("Price per hour must be a number greater than 0");
        }
    }

    if (data.openingTime !== undefined) {
        if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(data.openingTime)) {
            errors.push("Opening time must be HH:mm");
        }
    }

    if (data.closingTime !== undefined) {
        if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(data.closingTime)) {
            errors.push("Closing time must be HH:mm");
        }
    }

    if (data.images !== undefined) {
        if (!Array.isArray(data.images)) {
            errors.push("Images must be an array");
        } else if (data.images.length > 10) {
            errors.push("You can upload maximum 10 images");
        }
    }

    if (data.sport !== undefined && data.sport !== "football") {
        errors.push("Sport must be football");
    }

    if (data.amenities !== undefined && !Array.isArray(data.amenities)) {
        errors.push("Amenities must be an array");
    }

    if (data.isAvailable !== undefined && typeof data.isAvailable !== "boolean") {
        errors.push("isAvailable must be true or false");
    }

    if (
        data.status !== undefined &&
        !["active", "inactive"].includes(data.status)
    ) {
        errors.push("Status must be active or inactive");
    }

    return errors;
};


export const fieldIdValidation = (data) => {
    const errors = [];

    if (!data.id) {
        errors.push("Field ID is required");
        return errors;
    }

    if (!/^[0-9a-fA-F]{24}$/.test(data.id)) {
        errors.push("Invalid Field ID");
    }

    return errors;
};

export const searchFieldsValidation = (data) => {
    const errors = [];

    if (!data.search) {
        errors.push("Search is required");
    }

    if (
        data.search &&
        typeof data.search !== "string"
    ) {
        errors.push("Search must be a string");
    }

    return errors;
};

export const filterByFieldTypeValidation = (data) => {
    const errors = [];

    if (!data.fieldType) {
        errors.push("Field type is required");
    }

    if (
        data.fieldType &&
        !["5-a-side", "7-a-side", "11-a-side"].includes(data.fieldType)
    ) {
        errors.push(
            "Field type must be 5-a-side, 7-a-side or 11-a-side"
        );
    }

    return errors;
};

export const filterByPriceValidation = (data) => {
    const errors = [];

    if (data.minPrice === undefined && data.maxPrice === undefined) {
        errors.push("minPrice or maxPrice is required");
    }

    if (
        data.minPrice !== undefined &&
        (isNaN(data.minPrice) || Number(data.minPrice) < 0)
    ) {
        errors.push("minPrice must be a valid positive number");
    }

    if (
        data.maxPrice !== undefined &&
        (isNaN(data.maxPrice) || Number(data.maxPrice) < 0)
    ) {
        errors.push("maxPrice must be a valid positive number");
    }

    if (
        data.minPrice !== undefined &&
        data.maxPrice !== undefined &&
        Number(data.minPrice) > Number(data.maxPrice)
    ) {
        errors.push("minPrice cannot be greater than maxPrice");
    }

    return errors;
};