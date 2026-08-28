import Booking from "./booking.model.js";
import Field from "../fields/field.model.js";

// Test
export const test = (req, res) => {
    res.json({
        message: "Booking API is running"
    });
};


// Convert "HH:mm" to minutes
const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);

    return hours * 60 + minutes;
};


// Calculate duration in hours
const calculateDuration = (startTime, endTime) => {
    const start = timeToMinutes(startTime);
    const end = timeToMinutes(endTime);

    if (end <= start) {
        throw new Error("End time must be after start time");
    }

    const difference = end - start;

    if (difference % 60 !== 0) {
        throw new Error("Booking duration must be in full hours");
    }

    return difference / 60;
};


// Check if two bookings overlap
const hasTimeOverlap = async ({
    fieldId,
    bookingDate,
    startTime,
    endTime,
    excludeBookingId = null
}) => {

    const query = {
        field: fieldId,
        bookingDate: bookingDate,

        // Ignore cancelled/rejected bookings
        status: {
            $in: ["pending", "confirmed", "completed"]
        },

        $or: [
            {
                startTime: { $lt: endTime },
                endTime: { $gt: startTime }
            }
        ]
    };

    if (excludeBookingId) {
        query._id = { $ne: excludeBookingId };
    }

    const existingBooking = await Booking.findOne(query);

    return !!existingBooking;
};


// Create Booking
export const createBooking = async (req, res) => {
    try {

        const {
            fieldId,
            date,
            startTime,
            endTime,
            notes
        } = req.body;

        // Get field
        const field = await Field.findById(fieldId);

        if (!field) {
            return res.status(404).json({
                message: "Field not found"
            });
        }

        // Check field availability
        if (!field.isAvailable || field.status !== "active") {
            return res.status(400).json({
                message: "Field is not available"
            });
        }

        // Validate duration
        let duration;

        try {
            duration = calculateDuration(
                startTime,
                endTime
            );
        } catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }

        if (duration > 12) {
            return res.status(400).json({
                message: "Booking duration cannot exceed 12 hours"
            });
        }

        // Check opening / closing time
        const requestedStart = timeToMinutes(startTime);
        const requestedEnd = timeToMinutes(endTime);

        const openingTime = timeToMinutes(
            field.openingTime
        );

        const closingTime = timeToMinutes(
            field.closingTime
        );

        if (
            requestedStart < openingTime ||
            requestedEnd > closingTime
        ) {
            return res.status(400).json({
                message: "Booking time is outside field working hours"
            });
        }

        // Check overlap
        const overlap = await hasTimeOverlap({
            fieldId,
            bookingDate: new Date(date),
            startTime,
            endTime
        });

        if (overlap) {
            return res.status(409).json({
                message: "Field is already booked during this time"
            });
        }

        // Calculate price
        const pricePerHour = field.pricePerHour;

        const totalPrice =
            duration * pricePerHour;

        // Create booking
        const booking = await Booking.create({
            user: req.user?._id,
            field: fieldId,
            bookingDate: new Date(date),
            startTime,
            endTime,
            duration,
            pricePerHour,
            totalPrice,
            notes,
            status: "pending"
        });

        return res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {

        return res.status(500).json({
            message: "Failed to create booking",
            error: error.message
        });
    }
};


// Get bookings
export const getBookings = async (req, res) => {
    try {

        const filter = {};

        // If logged-in customer
        if (req.user?.role === "customer") {
            filter.user = req.user._id;
        }

        // Owner → bookings of his fields
        if (req.user?.role === "owner") {

            const ownerFields = await Field.find({
                owner: req.user._id
            }).select("_id");

            const fieldIds = ownerFields.map(
                field => field._id
            );

            filter.field = {
                $in: fieldIds
            };
        }

        // Optional status filter
        if (req.query.status) {
            filter.status = req.query.status;
        }

        const bookings = await Booking.find(filter)
            .populate("user", "name email phone")
            .populate("field", "name location pricePerHour")
            .sort({ bookingDate: -1, startTime: -1 });

        return res.status(200).json({
            message: "Bookings fetched successfully",
            count: bookings.length,
            bookings
        });

    } catch (error) {

        return res.status(500).json({
            message: "Failed to fetch bookings",
            error: error.message
        });
    }
};


// Get booking by ID
export const getBookingById = async (req, res) => {
    try {

        const { id } = req.params;

        const booking = await Booking.findById(id)
            .populate("user", "name email phone")
            .populate(
                "field",
                "name location address city pricePerHour owner"
            );

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        // Customer can only see own booking
        if (
            req.user?.role === "customer" &&
            booking.user._id.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You are not authorized to view this booking"
            });
        }

        // Owner can only see his field booking
        if (req.user?.role === "owner") {

            if (
                booking.field.owner.toString() !==
                req.user._id.toString()
            ) {
                return res.status(403).json({
                    message: "You are not authorized to view this booking"
                });
            }
        }

        return res.status(200).json({
            message: "Booking fetched successfully",
            booking
        });

    } catch (error) {

        return res.status(500).json({
            message: "Failed to fetch booking",
            error: error.message
        });
    }
};


// Update Booking
export const updateBooking = async (req, res) => {
    try {

        const { id } = req.params;

        const booking = await Booking.findById(id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        // Customer can update only own booking
        if (
            req.user?.role === "customer" &&
            booking.user.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You are not authorized"
            });
        }

        // Owner cannot update bookings
        if (req.user?.role === "owner") {
            return res.status(403).json({
                message: "Owner cannot update bookings"
            });
        }

        if (
            ["cancelled", "completed"].includes(
                booking.status
            )
        ) {
            return res.status(400).json({
                message: "This booking cannot be updated"
            });
        }

        const {
            date,
            startTime,
            endTime,
            notes
        } = req.body;

        const newDate = date
            ? new Date(date)
            : booking.bookingDate;

        const newStartTime =
            startTime || booking.startTime;

        const newEndTime =
            endTime || booking.endTime;

        const duration = calculateDuration(
            newStartTime,
            newEndTime
        );

        const overlap = await hasTimeOverlap({
            fieldId: booking.field,
            bookingDate: newDate,
            startTime: newStartTime,
            endTime: newEndTime,
            excludeBookingId: booking._id
        });

        if (overlap) {
            return res.status(409).json({
                message: "Field is already booked during this time"
            });
        }

        const field = await Field.findById(
            booking.field
        );

        if (!field) {
            return res.status(404).json({
                message: "Field not found"
            });
        }

        booking.bookingDate = newDate;
        booking.startTime = newStartTime;
        booking.endTime = newEndTime;
        booking.duration = duration;
        booking.pricePerHour = field.pricePerHour;
        booking.totalPrice =
            duration * field.pricePerHour;

        if (notes !== undefined) {
            booking.notes = notes;
        }

        await booking.save();

        return res.status(200).json({
            message: "Booking updated successfully",
            booking
        });

    } catch (error) {

        return res.status(500).json({
            message: "Failed to update booking",
            error: error.message
        });
    }
};


// Cancel Booking
export const cancelBooking = async (req, res) => {
    try {

        const { id } = req.params;

        const booking = await Booking.findById(id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        // Customer can cancel only own booking
        if (
            req.user?.role === "customer" &&
            booking.user.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You cannot cancel another user's booking"
            });
        }

        // Owner cannot cancel
        if (req.user?.role === "owner") {
            return res.status(403).json({
                message: "Owner cannot cancel bookings"
            });
        }

        if (
            ["cancelled", "completed"].includes(
                booking.status
            )
        ) {
            return res.status(400).json({
                message: "Booking cannot be cancelled"
            });
        }

        booking.status = "cancelled";
        booking.cancelledBy =
            req.user?._id || null;

        booking.cancellationReason =
            req.body.cancellationReason || null;

        await booking.save();

        return res.status(200).json({
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {

        return res.status(500).json({
            message: "Failed to cancel booking",
            error: error.message
        });
    }
};


// Confirm Booking
export const confirmBooking = async (req, res) => {
    try {

        const { id } = req.params;

        const booking = await Booking.findById(id)
            .populate("field", "owner");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        // Owner must own the field
        if (
            req.user?.role === "owner" &&
            booking.field.owner.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You can only confirm bookings for your fields"
            });
        }

        if (booking.status !== "pending") {
            return res.status(400).json({
                message: "Only pending bookings can be confirmed"
            });
        }

        booking.status = "confirmed";

        await booking.save();

        return res.status(200).json({
            message: "Booking confirmed successfully",
            booking
        });

    } catch (error) {

        return res.status(500).json({
            message: "Failed to confirm booking",
            error: error.message
        });
    }
};


// Reject Booking
export const rejectBooking = async (req, res) => {
    try {

        const { id } = req.params;

        const booking = await Booking.findById(id)
            .populate("field", "owner");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        // Owner must own the field
        if (
            req.user?.role === "owner" &&
            booking.field.owner.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You can only reject bookings for your fields"
            });
        }

        if (booking.status !== "pending") {
            return res.status(400).json({
                message: "Only pending bookings can be rejected"
            });
        }

        booking.status = "rejected";

        await booking.save();

        return res.status(200).json({
            message: "Booking rejected successfully",
            booking
        });

    } catch (error) {

        return res.status(500).json({
            message: "Failed to reject booking",
            error: error.message
        });
    }
};


// Delete Booking
export const deleteBooking = async (req, res) => {
    try {

        const { id } = req.params;

        const booking = await Booking.findById(id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        await Booking.findByIdAndDelete(id);

        return res.status(200).json({
            message: "Booking deleted successfully"
        });

    } catch (error) {

        return res.status(500).json({
            message: "Failed to delete booking",
            error: error.message
        });
    }
};