import Joi from "joi";

const objectId = Joi.string().hex().length(24);

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

// Create Booking
export const createBookingSchema = Joi.object({
    fieldId: objectId.required().messages({
        "any.required": "Field ID is required",
        "string.hex": "Field ID must be a valid MongoDB ID",
        "string.length": "Field ID must be a valid MongoDB ID"
    }),

    date: Joi.date().required().messages({
        "any.required": "Booking date is required",
        "date.base": "Booking date must be a valid date"
    }),

    startTime: Joi.string().pattern(timeRegex).required().messages({
        "any.required": "Start time is required",
        "string.pattern.base": "Start time must be in HH:mm format"
    }),

    endTime: Joi.string().pattern(timeRegex).required().messages({
        "any.required": "End time is required",
        "string.pattern.base": "End time must be in HH:mm format"
    }),

    notes: Joi.string()
        .trim()
        .max(500)
        .allow("", null)
});

// Update Booking
export const updateBookingSchema = Joi.object({
    date: Joi.date(),

    startTime: Joi.string()
        .pattern(timeRegex)
        .messages({
            "string.pattern.base": "Start time must be in HH:mm format"
        }),

    endTime: Joi.string()
        .pattern(timeRegex)
        .messages({
            "string.pattern.base": "End time must be in HH:mm format"
        }),

    notes: Joi.string()
        .trim()
        .max(500)
        .allow("", null)
}).min(1);

// Cancel Booking
export const cancelBookingSchema = Joi.object({
    cancellationReason: Joi.string()
        .trim()
        .max(500)
        .allow("", null)
});

// Validation middleware
export const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) {
            return res.status(400).json({
                message: "Validation failed",
                errors: error.details.map((detail) => detail.message)
            });
        }

        req.body = value;

        next();
    };
};