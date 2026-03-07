const { createPaymentIntent } = require('../services/paymentService');

// @desc    Create Stripe Payment Intent
// @route   POST /api/payments/create-intent
// @access  Private
const createIntent = async (req, res, next) => {
  try {
    const { items, orderId } = req.body;
    
    // Default simple amount logic here. Recommend: calculate true amount natively from items ID in DB.
    const amount = items.reduce((acc, item) => acc + item.price * item.qty, 0);

    const paymentIntent = await createPaymentIntent(amount, 'usd', { orderId: orderId || '' });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createIntent,
};
