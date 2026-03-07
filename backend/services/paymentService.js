const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');

const createPaymentIntent = async (amount, currency = 'usd', metadata = {}) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Stripe expects amounts in cents
      currency,
      metadata,
    });
    return paymentIntent;
  } catch (error) {
    console.error('Stripe PaymentIntent Error:', error);
    throw new Error('Failed to create payment intent');
  }
};

const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;
  try {
    // Note: req.body MUST be raw buffer here, so this route needs express.raw() in server.js
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    
    // Example: update order status in DB based on paymentIntent.metadata.orderId
    if (paymentIntent.metadata && paymentIntent.metadata.orderId) {
      const order = await Order.findById(paymentIntent.metadata.orderId);
      if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = {
          id: paymentIntent.id,
          status: paymentIntent.status,
          update_time: paymentIntent.created,
          email_address: paymentIntent.receipt_email || '',
        };
        await order.save();
      }
    }
  }

  // Return a 200 response to acknowledge receipt of the event
  res.send();
};

module.exports = {
  createPaymentIntent,
  handleWebhook,
};
