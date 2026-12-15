const { env } = require('../config/env');
const { adminLoginSchema } = require('../utils/validators');
const { hashIp } = require('../utils/security');
const { loginAdmin, logoutAdmin, getSessionUser } = require('../services/authService');

function cookieOptions(expiresAt) {
  const opts = {
    httpOnly: true,
    secure: env.session.cookieSecure,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  };
  if (env.session.cookieDomain) {
    opts.domain = env.session.cookieDomain;
  }
  return opts;
}

async function login(req, res, next) {
  try {
    const creds = adminLoginSchema.parse(req.body);
    const { token, expiresAt, user } = await loginAdmin({
      email: creds.email,
      password: creds.password,
      ipHash: hashIp(req.ip),
      userAgent: req.get('User-Agent'),
    });

    res.cookie(env.session.cookieName, token, cookieOptions(expiresAt));
    return res.json({ data: { user } });
  } catch (err) {
    return next(err);
  }
}

async function logout(req, res, next) {
  try {
    const rawToken = req.cookies?.[env.session.cookieName];
    await logoutAdmin(rawToken, req.adminUser?.id || null, hashIp(req.ip));
    res.clearCookie(env.session.cookieName, {
      httpOnly: true,
      secure: env.session.cookieSecure,
      sameSite: 'lax',
      path: '/',
      ...(env.session.cookieDomain ? { domain: env.session.cookieDomain } : {}),
    });
    return res.json({ data: { loggedOut: true } });
  } catch (err) {
    return next(err);
  }
}

async function me(req, res, next) {
  try {
    const rawToken = req.cookies?.[env.session.cookieName];
    const session = await getSessionUser(rawToken);
    if (!session) {
      return res.json({ data: { user: null } });
    }
    return res.json({ data: { user: session.user } });
  } catch (err) {
    return next(err);
  }
}

module.exports = { login, logout, me };
