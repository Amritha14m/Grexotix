const { env } = require('../config/env');
const { getSessionUser } = require('../services/authService');
const { sendError } = require('../utils/errors');

async function requireAuth(req, res, next) {
  try {
    const rawToken = req.cookies?.[env.session.cookieName];
    const session = await getSessionUser(rawToken);
    if (!session) {
      return sendError(res, 401, 'UNAUTHORIZED', 'Authentication required. Please sign in.');
    }
    req.adminUser = session.user;
    req.sessionId = session.sessionId;
    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = { requireAuth };
