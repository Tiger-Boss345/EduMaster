const express = require('express');
const userController = require('../controllers/userController');
const { asyncHandler } = require('../utils/errorHandler');

const router = express.Router();

router.get('/profile/:userId', asyncHandler(userController.getUserProfile));
router.put('/profile/:userId', asyncHandler(userController.updateUserProfile));
router.put('/password/:userId', asyncHandler(userController.changePassword));
router.get('/dashboard/:userId', asyncHandler(userController.getDashboard));

module.exports = router;
