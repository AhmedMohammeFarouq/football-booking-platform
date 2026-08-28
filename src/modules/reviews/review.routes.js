// import { Router } from "express";

// const router = Router();

// router.get("/test", (req, res) => {
//     res.json({ message: "Review API is running" });
// });


import { Router } from 'express';
import reviewController from './review.controller.js';
import authMiddleware from '../../middlewares/auth.middleware.js';

const router = Router();


router.get('/fields/:id/reviews', reviewController.getFieldReviews);


router.post('/reviews', authMiddleware, reviewController.createReview);
router.put('/reviews/:id', authMiddleware, reviewController.updateReview);
router.delete('/reviews/:id', authMiddleware, reviewController.deleteReview);

export default router;