const express = require('express');
const paymentController = require('../controllers/paymentController');
const { asyncHandler } = require('../utils/errorHandler');

const router = express.Router();

router.post('/create-order', asyncHandler(paymentController.createOrder));
router.post('/verify-payment', asyncHandler(paymentController.verifyPayment));
router.get('/history/:userId', asyncHandler(paymentController.getPaymentHistory));
router.post('/refund/:paymentId', asyncHandler(paymentController.refundPayment));

module.exports = router;
