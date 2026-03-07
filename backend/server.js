require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middlewares
const { setupSecurityMiddlewares } = require('./middlewares/security');
const { apiLimiter } = require('./middlewares/rateLimiter');

app.use(apiLimiter);
setupSecurityMiddlewares(app);

// Stripe Webhook MUST be before express.json()
const { handleWebhook } = require('./services/paymentService');
app.post('/api/webhooks/stripe', express.raw({ type: 'application/json' }), handleWebhook);

// Parsers & Logging
const { requestLogger } = require('./middlewares/logger');
app.use(express.json());
app.use(requestLogger);

// Route dependencies
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');

// Basic Healthcheck
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'API is running' });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

// Error Middleware
app.use(notFound);
app.use(errorHandler);

// Database connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error', err);
    process.exit(1);
  }
};

app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server running on port ${PORT}`);
});
