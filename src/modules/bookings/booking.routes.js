import { Router } from "express";

import * as bookingController from "./booking.controller.js";
import * as bookingService from "./booking.service.js";

import {
    createBookingSchema,
    updateBookingSchema,
    cancelBookingSchema,
    validate
} from "./booking.validation.js";

import authMiddleware from "../../middlewares/auth.middleware.js";
import allowRoles from "../../middlewares/role.middleware.js";

const router = Router();

// Test
router.get("/test", bookingService.test);

// ====================
// Booking
// ====================

// Customer + Admin → Create
// Owner ❌
router.post(
    "/",
    authMiddleware,
    allowRoles("customer", "admin"),
    validate(createBookingSchema),
    bookingController.createBooking
);

// Customer → own bookings
// Owner → bookings of his fields
// Admin → all bookings
router.get(
    "/",
    authMiddleware,
    allowRoles("customer", "owner", "admin"),
    bookingController.getBookings
);

// Customer → own booking
// Owner → booking of his field
// Admin → any booking
router.get(
    "/:id",
    authMiddleware,
    allowRoles("customer", "owner", "admin"),
    bookingController.getBookingById
);

// Customer + Admin
// Owner ❌
router.put(
    "/:id",
    authMiddleware,
    allowRoles("customer", "admin"),
    validate(updateBookingSchema),
    bookingController.updateBooking
);

// Customer + Admin
// Owner ❌
router.put(
    "/:id/cancel",
    authMiddleware,
    allowRoles("customer", "admin"),
    validate(cancelBookingSchema),
    bookingController.cancelBooking
);

// Owner + Admin
router.put(
    "/:id/confirm",
    authMiddleware,
    allowRoles("owner", "admin"),
    bookingController.confirmBooking
);

// Owner + Admin
router.put(
    "/:id/reject",
    authMiddleware,
    allowRoles("owner", "admin"),
    bookingController.rejectBooking
);

// Admin only
router.delete(
    "/:id",
    authMiddleware,
    allowRoles("admin"),
    bookingController.deleteBooking
);

export default router;