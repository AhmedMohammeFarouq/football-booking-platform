// import {Router} from "express";

// import * as reviewService from "./review.service.js";
// const router = Router();

// router.get("/test", reviewService.test);

// export default router;

import reviewService from './review.service.js';
import { validateCreateReview, validateUpdateReview } from './review.validation.js';

class ReviewController {
  createReview = async (req, res) => {
    try {
      const validation = validateCreateReview(req.body);
      if (!validation.isValid) {
        return res.status(400).json({ errors: validation.errors });
      }

      const userId = req.user.id || req.user._id;
      const review = await reviewService.createReview(userId, req.body);
      return res.status(201).json({ success: true, data: review });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  };

  getFieldReviews = async (req, res) => {
    try {
      const { id: fieldId } = req.params;
      const reviews = await reviewService.getFieldReviews(fieldId);
      return res.status(200).json({ success: true, data: reviews });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  };

  updateReview = async (req, res) => {
    try {
      const validation = validateUpdateReview(req.body);
      if (!validation.isValid) {
        return res.status(400).json({ errors: validation.errors });
      }

      const { id: reviewId } = req.params;
      const userId = req.user.id || req.user._id;

      const review = await reviewService.updateReview(reviewId, userId, req.body);
      return res.status(200).json({ success: true, data: review });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  };

  deleteReview = async (req, res) => {
    try {
      const { id: reviewId } = req.params;
      const userId = req.user.id || req.user._id;

      const result = await reviewService.deleteReview(reviewId, userId);
      return res.status(200).json({ success: true, message: result.message });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  };
}

export default new ReviewController();