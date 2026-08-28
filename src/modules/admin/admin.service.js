// export const test = (req, res) => {
//   res.json({ message: "Review API is running" });
// };
const User = require('../users/user.model');    
const Field = require('../fields/field.model');
const Booking = require('../bookings/booking.model');
const Review = require('../reviews/review.model');

class AdminService {
  // 1. User Management
  async getAllUsers() {
    return await User.find().select('-password').sort({ createdAt: -1 });
  }

  async deleteUser(userId) {
    const user = await User.findByIdAndDelete(userId);
    if (!user) throw new Error('User not found');
    return { message: 'User deleted successfully' };
  }

  // 2. Field Management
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

  // 3. Booking Management
  async getAllBookings() {
    return await Booking.find()
      .populate('userId', 'name email')
      .populate('fieldId', 'name')
      .sort({ createdAt: -1 });
  }

  // 4. Review Management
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

  // 5. Statistics (Optional Feature)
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

module.exports = new AdminService();