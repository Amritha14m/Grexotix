const fs = require('node:fs/promises');
const path = require('node:path');
const mysql = require('mysql2/promise');
const { env } = require('../config/env');

async function main() {
  const schemaPath = path.resolve(__dirname, '../../../database/schema.sql');
  const sql = await fs.readFile(schemaPath, 'utf8');

  const conn = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    database: env.db.database,
    multipleStatements: true,
    charset: 'utf8mb4',
  });

  try {
    await conn.query(sql);
    console.log('[db:init] Schema applied successfully.');
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error('[db:init] Failed:', err.message);
  process.exit(1);
});
