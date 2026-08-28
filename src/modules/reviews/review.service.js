

// export const test = (req, res) => {
//   res.json({ message: "Review API is running" });
// };
const Review = require('./review.model');
const Booking = require('../bookings/booking.model');

class ReviewService {
 
  async createReview(userId, reviewData) {
    const { fieldId, bookingId, rating, comment } = reviewData;

  
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    
    if (booking.userId.toString() !== userId.toString()) {
      throw new Error('You can only review your own bookings');
    }

    
    if (booking.fieldId.toString() !== fieldId.toString()) {
      throw new Error('Booking does not belong to this field');
    }

     
    if (booking.status !== 'completed') {
      throw new Error('You can only review after the booking is completed');
    }
  

    const existingReview = await Review.findOne({ bookingId });
    if (existingReview) {
      throw new Error('You have already submitted a review for this booking');
    }

    const review = await Review.create({
      userId,
      fieldId,
      bookingId,
      rating,
      comment,
    });

    return review;
  }

  
  async getFieldReviews(fieldId) {
    return await Review.find({ fieldId })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
  }

  
  async updateReview(reviewId, userId, updateData) {
    const review = await Review.findById(reviewId);
    if (!review) {
      throw new Error('Review not found');
    }

    if (review.userId.toString() !== userId.toString()) {
      throw new Error('Unauthorized: You can only edit your own review');
    }

    if (updateData.rating) review.rating = updateData.rating;
    if (updateData.comment) review.comment = updateData.comment;

    await review.save();
    return review;
  }

  
  async deleteReview(reviewId, userId) {
    const review = await Review.findById(reviewId);
    if (!review) {
      throw new Error('Review not found');
    }

    if (review.userId.toString() !== userId.toString()) {
      throw new Error('Unauthorized: You can only delete your own review');
    }

    await review.deleteOne();
    return { message: 'Review deleted successfully' };
  }
}

module.exports = new ReviewService();