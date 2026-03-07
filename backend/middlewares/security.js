const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');

// The cors config allows the frontend specified in ENV
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200,
};

const setupSecurityMiddlewares = (app) => {
  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(compression());
};

module.exports = { setupSecurityMiddlewares };
