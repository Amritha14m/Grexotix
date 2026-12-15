const bcrypt = require('bcryptjs');
const { query, closePool } = require('../database/pool');

const SALT_ROUNDS = 12;

async function main() {
  const name = process.env.ADMIN_NAME || 'Grexotix Administrator';
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  const role = process.env.ADMIN_ROLE === 'ADMIN' ? 'ADMIN' : 'SUPER_ADMIN';

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Set a valid ADMIN_EMAIL in environment variables before running admin:create.');
  }
  if (password.length < 12) {
    throw new Error('Set ADMIN_PASSWORD with at least 12 characters before running admin:create.');
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  await query(
    `INSERT INTO admin_users (full_name, email, password_hash, role, is_active)
     VALUES (?, ?, ?, ?, 1)
     ON DUPLICATE KEY UPDATE
       full_name = VALUES(full_name),
       password_hash = VALUES(password_hash),
       role = VALUES(role),
       is_active = 1`,
    [name, email, passwordHash, role],
  );

  console.log(`[admin:create] Admin account ready for ${email} (${role}).`);
  await closePool();
}

main().catch(async (err) => {
  console.error('[admin:create] Error:', err.message);
  await closePool();
  process.exit(1);
});
