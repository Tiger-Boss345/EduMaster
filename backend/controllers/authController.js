const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { errors } = require('../utils/errorHandler');
const { validateEmail, validatePassword } = require('../utils/validators');
const logger = require('../utils/logger');

// Generate JWT Token
const generateToken = (id, expiresIn = '7d') => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn });
};

// Signup Controller
exports.signup = async (req, res) => {
  const { firstName, lastName, email, phone, password, role } = req.body;

  // Validation
  if (!firstName || !lastName || !email || !password) {
    throw errors.VALIDATION_ERROR('All fields are required');
  }

  if (!validateEmail(email)) {
    throw errors.VALIDATION_ERROR('Invalid email format');
  }

  if (!validatePassword(password)) {
    throw errors.VALIDATION_ERROR('Password must contain at least 8 characters, including uppercase, lowercase, number, and special character');
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw errors.CONFLICT('Email already registered');
  }

  // Create new user
  const user = new User({
    firstName,
    lastName,
    email,
    phone,
    password,
    role: role || 'student',
    isEmailVerified: false
  });

  await user.save();

  // Generate token
  const token = generateToken(user._id);

  logger.info(`New user registered: ${email}`);

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    token,
    user: user.getPublicProfile()
  });
};

// Login Controller
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw errors.VALIDATION_ERROR('Email and password are required');
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw errors.UNAUTHORIZED('Invalid email or password');
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw errors.UNAUTHORIZED('Invalid email or password');
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  const token = generateToken(user._id);

  logger.info(`User logged in: ${email}`);

  res.json({
    success: true,
    message: 'Logged in successfully',
    token,
    user: user.getPublicProfile()
  });
};

// Forgot Password Controller
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    throw errors.VALIDATION_ERROR('Email is required');
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw errors.NOT_FOUND('User not found');
  }

  // Generate reset token
  const resetToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '15m' });
  user.verificationToken = resetToken;
  await user.save();

  // TODO: Send email with reset link

  res.json({
    success: true,
    message: 'Reset link sent to your email'
  });
};

// Reset Password Controller
exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!password) {
    throw errors.VALIDATION_ERROR('New password is required');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.verificationToken !== token) {
      throw errors.UNAUTHORIZED('Invalid or expired token');
    }

    user.password = password;
    user.verificationToken = null;
    await user.save();

    logger.info(`Password reset for user: ${user.email}`);

    res.json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (error) {
    throw errors.UNAUTHORIZED('Invalid or expired token');
  }
};

// Verify Email Controller
exports.verifyEmail = async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    throw errors.VALIDATION_ERROR('Email and OTP are required');
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw errors.NOT_FOUND('User not found');
  }

  // TODO: Implement OTP verification
  user.isEmailVerified = true;
  await user.save();

  res.json({
    success: true,
    message: 'Email verified successfully'
  });
};

// Resend OTP Controller
exports.resendOTP = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    throw errors.VALIDATION_ERROR('Email is required');
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw errors.NOT_FOUND('User not found');
  }

  // TODO: Resend OTP

  res.json({
    success: true,
    message: 'OTP sent to your email'
  });
};

// Google Auth Controller
exports.googleAuth = async (req, res) => {
  const { token } = req.body;

  if (!token) {
    throw errors.VALIDATION_ERROR('Google token is required');
  }

  // TODO: Verify token with Google API
  // const googleResponse = await verifyGoogleToken(token);

  res.json({
    success: true,
    message: 'Google authentication successful'
  });
};

// GitHub Auth Controller
exports.githubAuth = async (req, res) => {
  const { token } = req.body;

  if (!token) {
    throw errors.VALIDATION_ERROR('GitHub token is required');
  }

  // TODO: Verify token with GitHub API

  res.json({
    success: true,
    message: 'GitHub authentication successful'
  });
};

// Logout Controller
exports.logout = (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully'
  });
};

// Refresh Token Controller
exports.refreshToken = (req, res) => {
  const { token } = req.body;

  if (!token) {
    throw errors.VALIDATION_ERROR('Token is required');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const newToken = generateToken(decoded.id);

    res.json({
      success: true,
      token: newToken
    });
  } catch (error) {
    throw errors.UNAUTHORIZED('Invalid or expired token');
  }
};
