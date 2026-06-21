const express = require('express');
const chatController = require('../controllers/chatController');
const { asyncHandler } = require('../utils/errorHandler');

const router = express.Router();

router.post('/ask-doubt', asyncHandler(chatController.askDoubt));
router.get('/doubts/:userId', asyncHandler(chatController.getUserDoubts));
router.post('/resolve-doubt/:doubtId', asyncHandler(chatController.resolveDoubt));
router.get('/messages/:conversationId', asyncHandler(chatController.getMessages));

module.exports = router;
