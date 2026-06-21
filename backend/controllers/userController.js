const User = require('../models/User');
const { errors } = require('../utils/errorHandler');

exports.getUserProfile = async (req, res) => {
  const { userId } = req.params;

  const user = await User.findById(userId)
    .populate('enrollment.courses')
    .lean();

  if (!user) {
    throw errors.NOT_FOUND('User not found');
  }

  res.json({
    success: true,
    user: user
  });
};

exports.updateUserProfile = async (req, res) => {
  const { userId } = req.params;
  const { firstName, lastName, bio, preferences } = req.body;

  const user = await User.findByIdAndUpdate(
    userId,
    { firstName, lastName, bio, preferences },
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    message: 'Profile updated successfully',
    user: user.getPublicProfile()
  });
};

exports.changePassword = async (req, res) => {
  const { userId } = req.params;
  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(userId).select('+password');

  const isPasswordValid = await user.comparePassword(oldPassword);
  if (!isPasswordValid) {
    throw errors.UNAUTHORIZED('Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  res.json({
    success: true,
    message: 'Password changed successfully'
  });
};

exports.getDashboard = async (req, res) => {
  const { userId } = req.params;

  const user = await User.findById(userId)
    .populate('enrollment.courses')
    .lean();

  if (!user) {
    throw errors.NOT_FOUND('User not found');
  }

  res.json({
    success: true,
    dashboard: {
      user: user,
      enrolledCourses: user.enrollment.courses,
      totalCourses: user.enrollment.totalCourses,
      completedCourses: user.enrollment.completedCourses
    }
  });
};
