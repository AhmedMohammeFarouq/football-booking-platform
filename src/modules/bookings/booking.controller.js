import * as bookingService from "./booking.service.js";

export const createBooking = async (req, res) => {
    return bookingService.createBooking(req, res);
};

export const getBookings = async (req, res) => {
    return bookingService.getBookings(req, res);
};

export const getBookingById = async (req, res) => {
    return bookingService.getBookingById(req, res);
};

export const updateBooking = async (req, res) => {
    return bookingService.updateBooking(req, res);
};

export const cancelBooking = async (req, res) => {
    return bookingService.cancelBooking(req, res);
};

export const confirmBooking = async (req, res) => {
    return bookingService.confirmBooking(req, res);
};

export const rejectBooking = async (req, res) => {
    return bookingService.rejectBooking(req, res);
};

export const deleteBooking = async (req, res) => {
    return bookingService.deleteBooking(req, res);
};