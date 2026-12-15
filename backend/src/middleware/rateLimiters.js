const rateLimit = require('express-rate-limit');
const { sendError } = require('../utils/errors');

const createLimiter = (windowMs, max, code, message) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => sendError(res, 429, code, message),
  });

const generalApiLimiter = createLimiter(
  15 * 60 * 1000,
  200,
  'RATE_LIMITED',
  'Too many requests. Please try again in a few minutes.',
);

const enquirySubmitLimiter = createLimiter(
  15 * 60 * 1000,
  15,
  'SUBMISSION_RATE_LIMITED',
  'You have submitted several requests recently. Please wait a few minutes and try again.',
);

const authLoginLimiter = createLimiter(
  15 * 60 * 1000,
  10,
  'AUTH_RATE_LIMITED',
  'Too many login attempts. Please wait 15 minutes before trying again.',
);

module.exports = {
  generalApiLimiter,
  enquirySubmitLimiter,
  authLoginLimiter,
};
