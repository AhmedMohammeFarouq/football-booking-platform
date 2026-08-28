const express = require('express');
const router = express.Router();
const adminController = require('./admin.controller');


const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');


router.use(authMiddleware, roleMiddleware('admin'));

// Users Management
router.get('/users', adminController.getUsers);
router.delete('/users/:id', adminController.deleteUser);

// Fields Management
router.get('/fields', adminController.getFields);
router.put('/fields/:id/approve', adminController.approveField);
router.put('/fields/:id/reject', adminController.rejectField);
router.delete('/fields/:id', adminController.deleteField);

// Bookings Management
router.get('/bookings', adminController.getBookings);

// Reviews Management
router.get('/reviews', adminController.getReviews);
router.delete('/reviews/:id', adminController.deleteReview);

// Statistics
router.get('/statistics', adminController.getStatistics);

module.exports = router;