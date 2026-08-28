import { Router } from "express";

import * as bookingController from "./booking.controller.js";
import * as bookingService from "./booking.service.js";

import {
    createBookingSchema,
    updateBookingSchema,
    cancelBookingSchema,
    validate
} from "./booking.validation.js";

const router = Router();

// Test
router.get("/test", bookingService.test);

// Create Booking
router.post(
    "/",
    validate(createBookingSchema),
    bookingController.createBooking
);


// Get all bookings
router.get(
    "/",
    bookingController.getBookings
);

// Get booking by ID
router.get(
    "/:id",
    bookingController.getBookingById
);

// Update booking
router.put(
    "/:id",
    validate(updateBookingSchema),
    bookingController.updateBooking
);

// Cancel booking
router.put(
    "/:id/cancel",
    validate(cancelBookingSchema),
    bookingController.cancelBooking
);

// Confirm booking
router.put(
    "/:id/confirm",
    bookingController.confirmBooking
);

// Reject booking
router.put(
    "/:id/reject",
    bookingController.rejectBooking
);

// Delete booking
router.delete(
    "/:id",
    bookingController.deleteBooking
);

export default router;