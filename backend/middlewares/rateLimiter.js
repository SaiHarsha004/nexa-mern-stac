const rateLimit = require('express-rate-limit');

// Allow configuring rate limit from env (e.g. 100 requests per 15 minutes)
const limit = parseInt(process.env.RATE_LIMIT) || 100;

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: limit, // Limit each IP to X requests per `window`
  standardHeaders: true, 
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes',
    errorCode: 'API_429'
  }
});

module.exports = { apiLimiter };
