import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@testing-library/jest-dom/matchers': path.resolve(__dirname, 'node_modules/@testing-library/jest-dom/dist/matchers.js'),
      '@testing-library/react': path.resolve(__dirname, 'node_modules/@testing-library/react'),
      '@testing-library/user-event': path.resolve(__dirname, 'node_modules/@testing-library/user-event'),
      'react-router-dom': path.resolve(__dirname, 'node_modules/react-router-dom'),
    },
  },
  server: {
    fs: {
      allow: [path.resolve(__dirname, '..')],
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: [path.resolve(__dirname, '../tests/unit/frontend/setup.js')],
    include: ['../tests/unit/frontend/**/*.test.{js,jsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'html'],
      reportsDirectory: '../tests/reports/coverage-frontend',
      include: [
        'src/components/Header.jsx',
        'src/components/Footer.jsx',
        'src/components/EnquiryForm.jsx',
        'src/components/ui/PageHero.jsx',
        'src/components/ui/Button.jsx',
        'src/components/studio/DigitalStudioHero.jsx',
        'src/pages/OurProductsPage.jsx',
        'src/pages/ContactPage.jsx',
        'src/pages/CampusToCorporatePage.jsx',
        'src/services/api.js',
      ],
    },
  },
});
