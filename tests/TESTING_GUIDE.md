# Testing Guide — Grexotix Edutech LLP Website

This repository contains automated unit, API integration, and Playwright end-to-end (E2E) tests covering the React frontend and Express REST API backend.

## Test Folder Structure

```text
tests/
  unit/
    frontend/
      setup.js                  # Vitest + jest-dom + DOM API polyfills
      header-footer.test.jsx    # Header logo, nav order, dropdowns, mobile menu, Footer
      hero-and-pages.test.jsx   # DigitalStudioHero, OurProductsPage, PageHero, CampusToCorporatePage
      contact-form.test.jsx     # ContactPage + EnquiryForm validation, submit, error states
      api.service.test.js       # API client, headers, query strings, ApiError handling
    backend/
      security-and-errors.test.js # SHA-256, HMAC, ref codes, escapeHtml, CSV sanitizer, AppError
      validators.test.js          # All 9 Zod v4 validation schemas
      middleware.test.js          # requireAuth, errorHandler, notFoundHandler
      services.test.js            # mailService, pool.pingDatabase, enquiryService, authService
  integration/
    api.integration.test.js     # Supertest suite against createApp() (DB/SMTP mocked)
  e2e/
    grexotix.spec.js            # 5 user workflows + 8-viewport responsive sweep
  fixtures/
    mockData.js                 # Shared mock admin/enquiry fixtures
  TESTING_GUIDE.md
  TEST_CASES.md
  PLAYWRIGHT_SETUP.md
  TEST_REPORT.md
```

Generated reports (ignored by Git) are written to `tests/reports/`:
- `tests/reports/coverage-frontend/` — Vitest V8 HTML & JSON summary coverage for frontend
- `tests/reports/coverage-backend/` — Vitest V8 HTML & JSON summary coverage for backend
- `tests/reports/playwright/` — Playwright HTML report
- `tests/reports/screenshots/` — Captured desktop & mobile hero screenshots

## Prerequisites

Install dependencies once per package:

```bash
npm install
npm install --prefix frontend
npm install --prefix backend
npx playwright install chromium
```

## Running Tests

Run from the repository root (`e:\Grexotix`):

| Command | Description |
| --- | --- |
| `npm run test:unit:frontend` | Frontend Vitest + React Testing Library unit tests |
| `npm run test:unit:backend` | Backend Vitest unit tests (mocked MySQL & SMTP) |
| `npm run test:unit` | Both frontend and backend unit suites |
| `npm run test:integration` | Backend Supertest REST API integration tests |
| `npm run test:e2e` | Playwright Chromium E2E tests against `frontend` preview build |
| `npm run test:coverage` | Frontend & backend suites with V8 coverage reports |
| `npm test` | Full unit + integration test suites |
| `npm run build` | Production Vite build (`frontend/dist`) |

> **Important:** Always run `npm run build` before `npm run test:e2e` so Playwright tests the latest production bundle served on `http://127.0.0.1:4173`.

## Database & External Services Safety

- Isolated unit and integration tests mock `mysql2/promise` and `nodemailer` so they never touch production data or send live emails.
- To verify against a **live test MySQL database** and SMTP server, configure `backend/.env` pointing exclusively to a dedicated staging/test database (never production), run `npm run db:init --prefix backend`, create a test admin via `npm run admin:create --prefix backend`, and test `/api/health` plus form submissions manually.
