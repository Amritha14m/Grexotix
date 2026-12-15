# Grexotix Website — Final Test & Audit Report

**Date:** 2026-12-15  
**Target:** Grexotix Edutech LLP Corporate Website (`frontend/` + `backend/` + `database/`)  
**Environment:** Windows, Node `v26.13.1`, Vitest `v5.1.2`, Playwright Chromium `160.0.8195.19`

## 1. UI Adjustments Completed

| Area | Change Made | Verified |
| --- | --- | --- |
| **Header Logo** | Increased from `h-9 sm:h-10` to `h-11 sm:h-[48px]` (`width="192" height="70"`, `object-contain`, `pr-2`) inside `h-[78px]` header | Unit + E2E (`boundingBox().height >= 42px`) + Desktop & Mobile screenshots |
| **Hero Typography** | Reduced desktop headline to `44–46px` (`text-[30px] sm:text-[36px] lg:text-[44px] xl:text-[46px]`), description `15–18px`, CTAs `15–16px` | Desktop (`1440×900`) & Mobile (`390×844`) screenshots |
| **Slide Counter Removed** | Removed `01 / 07` / `04 / 07` eyebrow counter and numbered tab prefixes | Unit + E2E (`count === 0`) + screenshots |
| **Play / Pause Removed** | Removed Play/Pause button and `userPaused` state; kept automatic 5200ms looping (pauses on hover/touch, respects `prefers-reduced-motion`) | Unit + E2E (`count === 0`) + screenshots |
| **Dropdown UX Bug Fixed** | Fixed `Header.jsx` hover-then-click race where `onMouseEnter` opened dropdown and immediate `onClick` slammed it shut | Caught by RTL unit test; verified fixed in both RTL & Playwright E2E |

## 2. Automated Test Execution Summary

| Suite | Files | Tests Passed | Result |
| --- | --- | --- | --- |
| **Frontend Unit (`Vitest` + RTL)** | 4 | **20 / 20** | PASS (`10.37s`) |
| **Backend Unit (`Vitest`)** | 4 | **43 / 43** | PASS (`~0.5s`) |
| **Backend Integration (`Vitest` + Supertest)** | 1 | **9 / 9** | PASS (`3.49s`) |
| **End-to-End (`Playwright` Chromium)** | 1 | **6 / 6** | PASS (`9.8s`) |
| **Static QA (`qa-check.mjs`)** | 55 FE / 18 BE | 0 missing images, 0 unused photos, 0 banned strings | PASS |
| **Production Build (`vite build`)** | 1656 modules | Built cleanly (`HomePage` `11.21 kB` gzipped) | PASS (`9.99s`) |

## 3. Code Coverage (Vitest V8)

### Frontend Critical Modules (`tests/reports/coverage-frontend/`)
- **Overall:** **85.80%** Statements · **77.32%** Branches · **84.61%** Functions · **88.62%** Lines
- `services/api.js`: 96.00% stmts / 97.87% lines
- `pages/OurProductsPage.jsx`: 100% stmts / 100% lines
- `pages/ContactPage.jsx`: 100% stmts / 100% lines
- `pages/CampusToCorporatePage.jsx`: 100% stmts / 100% lines
- `components/ui/Button.jsx`: 100% stmts / 100% lines
- `components/ui/PageHero.jsx`: 100% stmts / 100% lines
- `components/Footer.jsx`: 90.00% stmts / 94.73% lines
- `components/Header.jsx`: 88.57% stmts / 92.18% lines
- `components/EnquiryForm.jsx`: 83.60% stmts / 86.79% lines
- `components/studio/DigitalStudioHero.jsx`: 61.66% stmts / 63.46% lines (timer/touch handlers covered visually in E2E)

### Backend REST API & Services (`tests/reports/coverage-backend/`)
- **Overall:** **93.54%** Statements · **87.89%** Branches · **98.63%** Functions · **93.45%** Lines
- `src/middleware/*`: 100% stmts / 100% branches / 100% lines
- `src/routes/index.js`: 100% stmts / 100% branches / 100% lines
- `src/utils/*`: 100% stmts / 96.29% branches / 100% lines
- `src/database/pool.js`: 100% stmts / 100% lines
- `src/services/authService.js`: 100% stmts / 100% lines
- `src/services/mailService.js`: 100% stmts / 100% lines
- `src/services/enquiryService.js`: 96.42% stmts / 96.38% lines
- `src/app.js`: 96.66% stmts / 96.55% lines

## 4. Playwright E2E Results (`tests/e2e/grexotix.spec.js`)

- **Workflow 1 (Website visitor):** PASS — Verified enlarged logo, zero hero counter, zero play/pause controls, scene tab switching, Services dropdown click-stay-open behavior, `/services/web-development` breadcrumbs, all 15 Campus to Corporate programs & inline accordion, zero broken images across `/` & `/campus-to-corporate`, Google Maps iframe & Directions link, mocked contact submission ref code, Our Network removed sections, and `/get-a-quote` returning 404.
- **Workflow 2 (Product visitor):** PASS — Verified `/our-products` Coming Soon content and Contact CTA routing.
- **Workflow 3 (Mobile visitor `390×844`):** PASS — Verified hamburger menu, Education dropdown, Campus to Corporate, mobile enquiry submission, and zero horizontal overflow.
- **Workflow 4 (Admin):** PASS — Verified login gate, invalid login 401 alert, valid login, KPI dashboard, detail modal status update to `RESOLVED` + internal notes, and logout returning to login gate.
- **Workflow 5 (Error handling):** PASS — Verified client validation, HTTP 503 alert, network abort alert, and custom 404 page.
- **Responsive Sweep (8 viewports):** PASS — Zero horizontal overflow at `1920×1080`, `1440×900`, `1366×768`, `1024×768`, `768×1024`, `430×932`, `390×844`, and `360×800`.

## 5. Remaining Bugs & Notes

- **No critical or high-priority bugs remaining.**
- **Minor visual observation:** On `1440×900`, the hero `<` `>` prev/next buttons wrap neatly onto a second row underneath the 7 scene tabs; legible and functional.
- **Console note in sandbox:** Playwright observed `net::ERR_NAME_NOT_RESOLVED` exclusively for external origins (Google Fonts, Google Maps iframe) because the test sandbox has no outbound DNS. Zero application/JS/React console errors occurred.

## 6. External Services Requiring Manual Verification (Not Verified Here)

- **Live MySQL 8 / MariaDB 10.6+ database:** No MySQL server binary exists in this test environment; SQL queries, idempotency deduplication, sessions, and audit logs were verified using mocked `mysql2/promise` pool responses. Must be tested against a live cPanel MySQL database after importing `database/schema.sql`.
- **Live SMTP email delivery:** Verified via mocked `nodemailer.createTransport`; live SMTP authentication and inbox delivery must be tested using real `backend/.env` credentials on cPanel.
- **Google Maps live iframe rendering:** Verified iframe URL & Directions link in DOM; blocked by sandbox DNS during headless test, so visually confirm live map pin in a regular browser with internet access.
- **Campus to Corporate Word document (`.docx`):** Not attached in workspace; content was sourced from `https://grexotix.com/campus-to-corporate/` and its 15 individual pages.
- **GitHub Pages UI setting:** Repository **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions** so `.github/workflows/deploy-pages.yml` publishes the built React app instead of `README.md`.

## 7. cPanel Deployment Readiness

- **Ready for cPanel staging/production deployment:** Static Vite build (`frontend/dist`), CommonJS Express Passenger entry (`backend/app.js`), `database/schema.sql`, `backend/.env.example`, `.htaccess`, `robots.txt`, `sitemap.xml`, and `DEPLOYMENT_CPANEL.md` are all in place.
- Configure `backend/.env` with real MySQL/SMTP/salt values on cPanel (never commit `.env`), run `database/schema.sql` import, create the initial admin user via `npm run admin:create --prefix backend`, and run smoke tests against `/api/health`.
