import mongoose, { Schema } from "mongoose";

const bookingSchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User is required"]
        },

        field: {
            type: Schema.Types.ObjectId,
            ref: "Field",
            required: [true, "Field is required"]
        },

        bookingDate: {
            type: Date,
            required: [true, "Booking date is required"]
        },

        startTime: {
            type: String,
            required: [true, "Start time is required"],
            match: [
                /^([01]\d|2[0-3]):([0-5]\d)$/,
                "Start time must be HH:mm"
            ]
        },

        endTime: {
            type: String,
            required: [true, "End time is required"],
            match: [
                /^([01]\d|2[0-3]):([0-5]\d)$/,
                "End time must be HH:mm"
            ]
        },

        duration: {
            type: Number,
            required: [true, "Duration is required"],
            min: [1, "Duration must be at least 1 hour"],
            max: [12, "Duration cannot exceed 12 hours"]
        },

        pricePerHour: {
            type: Number,
            required: [true, "Price per hour is required"],
            min: [1, "Price must be greater than 0"]
        },

        totalPrice: {
            type: Number,
            required: [true, "Total price is required"],
            min: [1, "Total price must be greater than 0"]
        },

        status: {
            type: String,
            enum: [
                "pending",
                "confirmed",
                "cancelled",
                "completed",
                "rejected",
            ],
            default: "pending"
        },

        notes: {
            type: String,
            trim: true,
            maxlength: [500, "Notes cannot exceed 500 characters"]
        },

        cancelledBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        cancellationReason: {
            type: String,
            trim: true,
            maxlength: [500, "Cancellation reason cannot exceed 500 characters"],
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Booking = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);

export default Booking;