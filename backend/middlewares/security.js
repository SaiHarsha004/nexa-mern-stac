const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');

// The cors config allows the frontend specified in ENV
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
];

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

const setupSecurityMiddlewares = (app) => {
  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(compression());
};

module.exports = { setupSecurityMiddlewares };
