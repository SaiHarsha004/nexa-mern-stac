const morgan = require('morgan');
const logger = require('../utils/logger');

const stream = {
  write: (message) => logger.info(message.trim()),
};

const requestLogger = process.env.NODE_ENV === 'production'
  ? morgan('combined', { stream })
  : morgan('dev');

module.exports = { requestLogger };
