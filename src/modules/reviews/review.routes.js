// import { Router } from "express";

// const router = Router();

// router.get("/test", (req, res) => {
//     res.json({ message: "Review API is running" });
// });

// export default router;
const express = require('express');
const router = express.Router();
const reviewController = require('./review.controller');
const authMiddleware = require('../../middlewares/auth.middleware'); 

router.get('/fields/:id/reviews', reviewController.getFieldReviews);


router.post('/reviews', authMiddleware, reviewController.createReview);
router.put('/reviews/:id', authMiddleware, reviewController.updateReview);
router.delete('/reviews/:id', authMiddleware, reviewController.deleteReview);

module.exports = router;