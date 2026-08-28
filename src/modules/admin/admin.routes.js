import { Router } from 'express';
import adminController from './admin.controller.js';
import authMiddleware from '../../middlewares/auth.middleware.js';
import roleMiddleware from '../../middlewares/role.middleware.js';

const router = Router();


router.use(authMiddleware, roleMiddleware('admin'));


router.get('/users', adminController.getUsers);
router.delete('/users/:id', adminController.deleteUser);


router.get('/fields', adminController.getFields);
router.put('/fields/:id/approve', adminController.approveField);
router.put('/fields/:id/reject', adminController.rejectField);
router.delete('/fields/:id', adminController.deleteField);


router.get('/bookings', adminController.getBookings);


router.get('/reviews', adminController.getReviews);
router.delete('/reviews/:id', adminController.deleteReview);


router.get('/statistics', adminController.getStatistics);

export default router;