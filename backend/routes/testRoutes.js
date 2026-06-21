const express = require('express');
const testController = require('../controllers/testController');
const { asyncHandler } = require('../utils/errorHandler');

const router = express.Router();

router.get('/', asyncHandler(testController.getAllTests));
router.get('/:testId', asyncHandler(testController.getTestById));
router.post('/create', asyncHandler(testController.createTest));
router.post('/:testId/submit', asyncHandler(testController.submitTest));
router.get('/:testId/results', asyncHandler(testController.getTestResults));
router.get('/:testId/leaderboard', asyncHandler(testController.getLeaderboard));

module.exports = router;
