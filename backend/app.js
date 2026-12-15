/**
 * Grexotix Edutech LLP - cPanel / Phusion Passenger Entry Point
 * Configure "Application startup file" as `app.js` in cPanel -> Setup Node.js App.
 */
const { env, warnIfMisconfigured } = require('./src/config/env');
const { createApp } = require('./src/app');
const { closePool } = require('./src/database/pool');

warnIfMisconfigured();

const app = createApp();

if (require.main === module) {
  const server = app.listen(env.port, () => {
    console.log(`[grexotix-api] Running in ${env.nodeEnv} mode on port ${env.port}`);
  });

  const shutdown = async () => {
    console.log('[grexotix-api] Shutting down gracefully...');
    server.close(async () => {
      await closePool();
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

module.exports = app;
