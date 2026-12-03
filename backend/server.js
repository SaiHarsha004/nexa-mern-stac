require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 5000;

// =====================================================================
// 1. CORS — MUST be the very FIRST middleware.
//    Using a function so ALL localhost ports are accepted automatically.
//    This prevents browser preflight (OPTIONS) requests from being
//    blocked by rate-limiting or other middleware.
// =====================================================================
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true);
    // Allow any localhost / 127.0.0.1 port in development
    const isLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    if (isLocalhost) return callback(null, true);
    // Allow production domain from env if set
    if (process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL) {
      return callback(null, true);
    }
    callback(new Error(`CORS policy: origin ${origin} not allowed`));
  },
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// =====================================================================
// 2. Security headers (helmet) and response compression
// =====================================================================
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(compression());

// =====================================================================
// 3. Rate limiter — generous limit so filter calls never get blocked
// =====================================================================
const rateLimit = require('express-rate-limit');
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'production' ? 200 : 2000, // very generous in dev
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
    errorCode: 'API_429',
  },
});
app.use('/api/', apiLimiter);

// =====================================================================
// 4. Stripe Webhook — MUST be before express.json()
// =====================================================================
const { handleWebhook } = require('./services/paymentService');
app.post(
  '/api/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  handleWebhook
);

// =====================================================================
// 5. Body parsing and request logging
// =====================================================================
const { requestLogger } = require('./middlewares/logger');
app.use(express.json());
app.use(requestLogger);

// =====================================================================
// 6. Routes
// =====================================================================
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'API is running' });
});

app.post('/api/newsletter', (req, res) => {
  const email = (req.body?.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }
  return res.status(200).json({ success: true, message: 'Subscribed to Nexa updates!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/settings', settingsRoutes);

// =====================================================================
// 7. Error handlers (must be last)
// =====================================================================
app.use(notFound);
app.use(errorHandler);

// =====================================================================
// 8. Start server
// =====================================================================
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
