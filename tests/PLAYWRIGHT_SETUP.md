# Playwright Setup — Grexotix Website

Playwright drives real headless Chromium against the built production bundle served via Vite preview (`http://127.0.0.1:4173`).

## Installed Packages & Browser

- Root devDependency: `@playwright/test` (`^1.50.1`)
- Browser binary: Playwright Chromium installed via:
  ```bash
  npx playwright install chromium
  ```

## Configuration (`playwright.config.js`)

- **Test directory:** `./tests/e2e`
- **Workers:** `2` (parallelized across files/tests)
- **Timeout:** `30s` per test
- **Base URL:** `process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173'`
- **Web server:** `npm run preview --prefix frontend -- --host 127.0.0.1 --port 4173` (`reuseExistingServer: !process.env.CI`)
- **Reports:** Console `list` + HTML report at `tests/reports/playwright/` (`open: 'never'`)
- **Screenshots/traces:** Failure screenshots + trace on first retry, plus manual hero screenshots saved in `tests/reports/screenshots/`

## Running Playwright

```bash
# 1. Build the latest production frontend bundle
npm run build

# 2. Run all E2E tests headless
npm run test:e2e

# 3. View the HTML report after a run
npx playwright show-report tests/reports/playwright
```

## Notes on API Mocking

The E2E tests intercept `/api/*` endpoints using `page.route(...)` so all 5 user journeys (including admin login, status updates, API 503 errors, and network failures) can execute deterministically without requiring a live MySQL server or sending real SMTP emails.

To test against a live staging backend instead, set `PLAYWRIGHT_BASE_URL` to the staging URL and run a dedicated smoke script against non-production data.
