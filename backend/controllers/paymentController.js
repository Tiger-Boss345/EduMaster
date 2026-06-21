const Payment = require('../models/Payment');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { errors } = require('../utils/errorHandler');

exports.createOrder = async (req, res) => {
  const { studentId, courseId, amount, paymentMethod } = req.body;

  if (!studentId || !courseId || !amount) {
    throw errors.VALIDATION_ERROR('Missing required fields');
  }

  if (paymentMethod === 'stripe') {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'inr',
          product_data: {
            name: `Course Enrollment`
          },
          unit_amount: amount * 100
        },
        quantity: 1
      }],
      mode: 'payment',
      success_url: `${process.env.CORS_ORIGIN}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CORS_ORIGIN}/payment/cancel`
    });

    res.json({
      success: true,
      sessionId: session.id,
      sessionUrl: session.url
    });
  }
};

exports.verifyPayment = async (req, res) => {
  const { sessionId, studentId, courseId } = req.body;

  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status === 'paid') {
    const payment = new Payment({
      studentId,
      courseId,
      amount: session.amount_total / 100,
      paymentMethod: 'stripe',
      transactionId: session.id,
      status: 'completed'
    });

    await payment.save();

    res.json({
      success: true,
      message: 'Payment verified successfully',
      paymentId: payment._id
    });
  } else {
    throw errors.VALIDATION_ERROR('Payment not completed');
  }
};

exports.getPaymentHistory = async (req, res) => {
  const { userId } = req.params;

  const payments = await Payment.find({ studentId: userId })
    .populate('courseId', 'title')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    payments
  });
};

exports.refundPayment = async (req, res) => {
  const { paymentId } = req.params;
  const { reason } = req.body;

  const payment = await Payment.findById(paymentId);

  if (!payment) {
    throw errors.NOT_FOUND('Payment not found');
  }

  // Refund through Stripe
  const refund = await stripe.refunds.create({
    charge: payment.transactionId,
    reason: reason || 'requested_by_customer'
  });

  payment.status = 'refunded';
  payment.refund = {
    refundId: refund.id,
    refundAmount: refund.amount / 100,
    refundReason: reason,
    refundDate: new Date(),
    refundStatus: refund.status
  };

  await payment.save();

  res.json({
    success: true,
    message: 'Refund processed successfully'
  });
};
