const crypto = require('node:crypto');
const { env } = require('../config/env');

function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

function generateSessionToken() {
  return crypto.randomBytes(48).toString('base64url');
}

function hashIp(ip) {
  if (!ip) return null;
  return crypto.createHmac('sha256', env.session.ipHashSalt).update(String(ip)).digest('hex');
}

function generateReferenceCode(prefix = 'GX') {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${datePart}-${randPart}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Neutralize spreadsheet formula injection when exporting user-supplied text to CSV.
 */
function sanitizeCsvCell(value) {
  if (value === null || value === undefined) return '""';
  let str = String(value).replace(/\r\n|\r|\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function safePayloadHash(payload) {
  return crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex');
}

module.exports = {
  hashToken,
  generateSessionToken,
  hashIp,
  generateReferenceCode,
  escapeHtml,
  sanitizeCsvCell,
  safePayloadHash,
};
