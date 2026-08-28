// export const test = (req, res) => {
//   res.json({ message: "Review API is running" });
// };
import User from '../users/user.model.js';
import Field from '../fields/field.model.js';
import Booking from '../bookings/booking.model.js';
import Review from '../reviews/review.model.js';

class AdminService {
  async getAllUsers() {
    return await User.find().select('-password').sort({ createdAt: -1 });
  }

  async deleteUser(userId) {
    const user = await User.findByIdAndDelete(userId);
    if (!user) throw new Error('User not found');
    return { message: 'User deleted successfully' };
  }

  async getAllFields() {
    return await Field.find().populate('ownerId', 'name email').sort({ createdAt: -1 });
  }

  async approveField(fieldId) {
    const field = await Field.findByIdAndUpdate(
      fieldId,
      { status: 'approved', isApproved: true },
      { new: true }
    );
    if (!field) throw new Error('Field not found');
    return field;
  }

  async rejectField(fieldId) {
    const field = await Field.findByIdAndUpdate(
      fieldId,
      { status: 'rejected', isApproved: false },
      { new: true }
    );
    if (!field) throw new Error('Field not found');
    return field;
  }

  async deleteField(fieldId) {
    const field = await Field.findByIdAndDelete(fieldId);
    if (!field) throw new Error('Field not found');
    return { message: 'Field deleted successfully' };
  }

  async getAllBookings() {
    return await Booking.find()
      .populate('userId', 'name email')
      .populate('fieldId', 'name')
      .sort({ createdAt: -1 });
  }

  async getAllReviews() {
    return await Review.find()
      .populate('userId', 'name email')
      .populate('fieldId', 'name')
      .sort({ createdAt: -1 });
  }

  async deleteReview(reviewId) {
    const review = await Review.findByIdAndDelete(reviewId);
    if (!review) throw new Error('Review not found');
    return { message: 'Review deleted successfully by Admin' };
  }

  async getStatistics() {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalOwners = await User.countDocuments({ role: 'owner' });
    const totalFields = await Field.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
    const cancelledBookings = await Booking.countDocuments({ status: 'cancelled' });

    return {
      totalUsers,
      totalOwners,
      totalFields,
      totalBookings,
      confirmedBookings,
      cancelledBookings,
    };
  }
}

export default new AdminService();