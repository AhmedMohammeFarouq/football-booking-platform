import mongoose, { Schema } from "mongoose";

const reviewSchema = new Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User is required"]
        },

        field: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Field",
            required: [true, "Field is required"]
        },

        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Booking",
            required: [true, "Booking is required"]
        },

        rating: {
            type: Number,
            required: [true, "Rating is required"],
            min: [1, "Rating must be at least 1"],
            max: [5, "Rating cannot exceed 5"]
        },

        comment: {
            type: String,
            required: [true, "Comment is required"],
            trim: true,
            minlength: [3, "Comment must be at least 3 characters"],
            maxlength: [1000, "Comment cannot exceed 1000 characters"]
        },

        status: {
            type: String,
            enum: ["visible", "hidden"],
            default: "visible"
        }
    },
    {
        timestamps: true
    }
);

const Review = mongoose.models.Review || mongoose.model("Review", reviewSchema);

export default Review;