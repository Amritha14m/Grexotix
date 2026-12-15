const { defineConfig } = require('vitest/config');

module.exports = defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['../tests/unit/backend/**/*.test.js', '../tests/integration/**/*.test.js'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'html'],
      reportsDirectory: '../tests/reports/coverage-backend',
      include: ['src/**/*.js'],
      exclude: ['src/scripts/**'],
    },
  },
});
