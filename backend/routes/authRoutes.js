const express = require('express');
const authController = require('../controllers/authController');
const { asyncHandler } = require('../utils/errorHandler');

const router = express.Router();

// Public routes
router.post('/signup', asyncHandler(authController.signup));
router.post('/login', asyncHandler(authController.login));
router.post('/forgot-password', asyncHandler(authController.forgotPassword));
router.post('/reset-password/:token', asyncHandler(authController.resetPassword));
router.post('/verify-email', asyncHandler(authController.verifyEmail));
router.post('/resend-otp', asyncHandler(authController.resendOTP));
router.post('/oauth/google', asyncHandler(authController.googleAuth));
router.post('/oauth/github', asyncHandler(authController.githubAuth));

// Protected routes
router.post('/logout', asyncHandler(authController.logout));
router.post('/refresh-token', asyncHandler(authController.refreshToken));

module.exports = router;
