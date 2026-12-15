const bcrypt = require('bcryptjs');
const { query } = require('../database/pool');
const { env } = require('../config/env');
const { AppError } = require('../utils/errors');
const { generateSessionToken, hashToken } = require('../utils/security');

const DUMMY_HASH = '$2a$12$e8jD2vK9dQ2Z2nF6H2x0LeK1S9dH7o0g1cQ9j0xG5dF2h1kL9mN3e';

function sanitizeAdmin(user) {
  return {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    role: user.role,
    lastLoginAt: user.last_login_at,
  };
}

async function loginAdmin({ email, password, ipHash, userAgent }) {
  const rows = await query(
    'SELECT id, full_name, email, password_hash, role, is_active, last_login_at FROM admin_users WHERE email = ? LIMIT 1',
    [email],
  );

  const user = rows[0];
  const hashToCheck = user ? user.password_hash : DUMMY_HASH;
  const matches = await bcrypt.compare(password, hashToCheck);

  if (!user || !user.is_active || !matches) {
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
  }

  const rawToken = generateSessionToken();
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + env.session.ttlHours * 60 * 60 * 1000);

  await query('DELETE FROM admin_sessions WHERE expires_at <= NOW()');
  await query(
    `INSERT INTO admin_sessions (admin_user_id, token_hash, ip_hash, user_agent, expires_at)
     VALUES (?, ?, ?, ?, ?)`,
    [user.id, tokenHash, ipHash || null, String(userAgent || '').slice(0, 250), expiresAt],
  );

  await query('UPDATE admin_users SET last_login_at = NOW() WHERE id = ?', [user.id]);
  await query(
    `INSERT INTO audit_logs (admin_user_id, action, entity_type, entity_id, ip_hash)
     VALUES (?, 'ADMIN_LOGIN', 'admin_users', ?, ?)`,
    [user.id, String(user.id), ipHash || null],
  );

  return {
    token: rawToken,
    expiresAt,
    user: sanitizeAdmin(user),
  };
}

async function getSessionUser(rawToken) {
  if (!rawToken || typeof rawToken !== 'string' || rawToken.length < 20) {
    return null;
  }
  const tokenHash = hashToken(rawToken);
  const rows = await query(
    `SELECT u.id, u.full_name, u.email, u.role, u.is_active, u.last_login_at, s.id AS session_id
     FROM admin_sessions s
     INNER JOIN admin_users u ON u.id = s.admin_user_id
     WHERE s.token_hash = ? AND s.expires_at > NOW() AND u.is_active = 1
     LIMIT 1`,
    [tokenHash],
  );
  if (rows.length === 0) return null;
  return { user: sanitizeAdmin(rows[0]), sessionId: rows[0].session_id };
}

async function logoutAdmin(rawToken, adminUserId, ipHash) {
  if (rawToken) {
    await query('DELETE FROM admin_sessions WHERE token_hash = ?', [hashToken(rawToken)]);
  }
  if (adminUserId) {
    await query(
      `INSERT INTO audit_logs (admin_user_id, action, entity_type, entity_id, ip_hash)
       VALUES (?, 'ADMIN_LOGOUT', 'admin_users', ?, ?)`,
      [adminUserId, String(adminUserId), ipHash || null],
    );
  }
}

module.exports = { loginAdmin, getSessionUser, logoutAdmin };
