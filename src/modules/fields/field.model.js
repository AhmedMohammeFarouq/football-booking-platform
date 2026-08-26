import mongoose, { Schema } from "mongoose";

const fieldSchema = new Schema(
    {
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Owner is required"]
        },

        name: {
            type: String,
            required: [true, "Field name is required"],
            trim: true,
            minlength: [2, "Field name must be at least 2 characters"],
            maxlength: [100, "Field name cannot exceed 100 characters"]
        },

        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
            maxlength: [1000, "Description cannot exceed 1000 characters"]
        },

        location: {
            type: String,
            required: [true, "Location is required"],
            trim: true
        },

        address: {
            type: String,
            required: [true, "Address is required"],
            trim: true,
            maxlength: [300, "Address cannot exceed 300 characters"]
        },

        city: {
            type: String,
            required: [true, "City is required"],
            trim: true
        },

        phone: {
            type: String,
            required: [true, "Phone is required"],
            match: [
                /^(01)[0-9]{9}$/,
                "Please enter a valid Egyptian phone number"
            ]
        },

        images: {
            type: [String],
            validate: {
                validator: function (images) {
                    return images.length <= 10;
                },
                message: "You can upload maximum 10 images"
            }
        },

        sport: {
            type: String,
            enum: ["football"],
            default: "football"
        },

        fieldType: {
            type: String,
            enum: ["5-a-side", "7-a-side", "11-a-side"],
            required: [true, "Field type is required"]
        },

        size: {
            type: String,
            required: [true, "Field size is required"],
            trim: true
        },

        pricePerHour: {
            type: Number,
            required: [true, "Price per hour is required"],
            min: [1, "Price must be greater than 0"]
        },

        amenities: {
            type: [String],
            default: []
        },

        openingTime: {
            type: String,
            required: [true, "Opening time is required"],
            match: [
                /^([01]\d|2[0-3]):([0-5]\d)$/,
                "Opening time must be HH:mm"
            ]
        },

        closingTime: {
            type: String,
            required: [true, "Closing time is required"],
            match: [
                /^([01]\d|2[0-3]):([0-5]\d)$/,
                "Closing time must be HH:mm"
            ]
        },

        isAvailable: {
            type: Boolean,
            default: true
        },

        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

const Field = mongoose.models.Field || mongoose.model("Field", fieldSchema);

export default Field;