# Automated Test Cases Inventory

## 1. Frontend Unit Tests (`tests/unit/frontend/`)

### Header & Footer (`header-footer.test.jsx`)
| ID | Case | Expected Outcome |
| --- | --- | --- |
| FE-HDR-01 | Enlarged official logo | Renders `grexotix-logo-alt.png`, `h-11 sm:h-[48px]`, `object-contain`, links to `/` |
| FE-HDR-02 | Primary navigation order | All 10 items visible; `Our Products` positioned after `Innovation Lab` and before `Skill Hub`; `Get a Quote` omitted |
| FE-HDR-03 | Services dropdown interaction | Hover-then-click keeps dropdown open (`aria-expanded="true"`), displays `Web Development`, closes on `Escape` |
| FE-HDR-04 | Mobile navigation drawer | Hamburger opens drawer, `Our Products` links to `/our-products`, `Education & Training` expands `Campus to Corporate` |
| FE-FTR-01 | Footer links & contact details | `Our Products`, `Privacy Policy`, `Terms of Use`, `info@grexotix.com` present; `Get a Quote` omitted |
| FE-FTR-02 | Newsletter form | Success confirmation displayed on 201; honest `role="alert"` error displayed on failure |

### Hero & Core Pages (`hero-and-pages.test.jsx`)
| ID | Case | Expected Outcome |
| --- | --- | --- |
| FE-HERO-01 | Hero controls & copy | Heading visible, `/services` and `/contact-us` CTAs present, zero `01 / 07` or `04 / 07` counters, zero Play/Pause buttons |
| FE-HERO-02 | Scene switching | Clicking `SEO` tab, Next arrow, and `Grexotix` tab transitions studio scene caption cleanly |
| FE-PROD-01 | Our Products page | `OUR PRODUCTS`, subtitle, `Coming Soon` badge & body copy, `Back to Home` and `Enquire / Contact Us` CTAs, no fake products |
| FE-BCR-01 | Breadcrumbs (`PageHero`) | Readable sizing (`text-[13.5px] sm:text-[15px]`), active `aria-current="page"`, valid Home and parent links |
| FE-C2C-01 | Campus to Corporate page | All 15 programs present in `#programs`; inline accordion expands expected outcomes; Quick View modal opens and closes on `Escape` |

### Contact Form (`contact-form.test.jsx`)
| ID | Case | Expected Outcome |
| --- | --- | --- |
| FE-CNT-01 | Contact details & Google Map | Responsive `maps.google.com` iframe, `Open in Google Maps` link, `mailto:` and `tel:` links rendered |
| FE-CNT-02 | Client validation | Submitting empty form surfaces errors for name, email, phone, and message |
| FE-CNT-03 | Valid submission | Calls `api.submitContact` once and displays confirmation + server `referenceCode` |
| FE-CNT-04 | Backend error handling | Displays honest `role="alert"` error and hides success confirmation |

### API Client (`api.service.test.js`)
| ID | Case | Expected Outcome |
| --- | --- | --- |
| FE-API-01 | Idempotency keys | Generates unique string keys >= 8 chars |
| FE-API-02 | All 14 REST methods | Sends JSON body, `Content-Type`, `Idempotency-Key`, and `credentials: 'include'` |
| FE-API-03 | Query string encoding | Omits empty/null params in `adminEnquiries` and `adminExportUrl` |
| FE-API-04 | Error parsing | Throws structured `ApiError` for JSON 4xx/5xx and non-JSON responses |
| FE-API-05 | Network failure | Maps rejected `fetch()` to `ApiError` with `status: 0`, `code: 'NETWORK_ERROR'` |

## 2. Backend Unit Tests (`tests/unit/backend/`)

- **Security & Errors (`security-and-errors.test.js`):** SHA-256 `hashToken`, entropy of `generateSessionToken`, HMAC `hashIp`, `generateReferenceCode` format, `escapeHtml`, CSV formula-injection neutralization (`=`, `+`, `-`, `@`, `\t`), `safePayloadHash`, `AppError`, `sendError`.
- **Validators (`validators.test.js`):** All 9 Zod v4 schemas (`contact`, `training`, `eventRegistration`, `career`, `internship`, `newsletter`, `adminLogin`, `updateEnquiry`, `listEnquiriesQuery`).
- **Middleware (`middleware.test.js`):** `notFoundHandler`, `errorHandler` (`AppError`, `ZodError`, invalid JSON, CORS denial, DB unavailable masking, generic 500 masking), `requireAuth` (missing cookie, unknown token, active session, DB error forwarding).
- **Services (`services.test.js`):** `mailService` (disabled, escaped HTML send, SMTP error resilience), `pool.pingDatabase`, `enquiryService` (create, idempotency dedup & 409 conflict, newsletter, stats numeric coercion, filtered list, 404 lookup, update + audit log, delete + audit log, CSV BOM + formula neutralization, subscribers), `authService` (login success, unknown/inactive/wrong password 401, short token handling, logout cleanup).

## 3. Backend API Integration Tests (`tests/integration/api.integration.test.js`)

- Root metadata, Helmet (`nosniff`, no `x-powered-by`), CORS allowlist vs 403 denied origin.
- `/api/health` 200 connected & 503 degraded; 404 unknown route & removed `/api/enquiries/quote` route; 400 malformed JSON.
- `POST /api/enquiries/contact`: 422 validation, 400 honeypot, 429 too fast, 201 valid with `Idempotency-Key`, 503 DB failure.
- `POST /api/enquiries/training`, `/event-registration`, `/career`, `/internship`, `/newsletter` returning 201 with domain prefixes (`TRN-`, `EVT-`, `JOB-`, `INT-`).
- Admin protection & lifecycle: 401 unauthenticated, anonymous `/auth/me`, login sets `HttpOnly` cookie, dashboard KPIs, 400 invalid ID, filtered list, PATCH status, CSV export formula escaping, DELETE, logout.
- Brute-force protection: `authLoginLimiter` returns 429 after 10 attempts.

## 4. Playwright E2E Tests (`tests/e2e/grexotix.spec.js`)

- **Workflow 1 – Website visitor:** Logo size, hero counter/playback removal, scene switching, Services dropdown click-stay-open fix, Campus to Corporate 15 programs + accordion, Contact Us Google Map + mocked submit, Our Network removed sections check, `/get-a-quote` 404 check, broken images & console error assertions.
- **Workflow 2 – Product visitor:** `/` → `Our Products` → `Coming Soon` → Contact CTA → `/contact-us`.
- **Workflow 3 – Mobile visitor (`390×844`):** Hamburger drawer navigation, zero horizontal overflow on `/` and `/campus-to-corporate`, mocked mobile contact submission.
- **Workflow 4 – Admin:** Unauthenticated login gate, invalid login 401 alert, valid login, dashboard KPIs & table, detail modal status update to `RESOLVED` + notes, logout returning to login screen.
- **Workflow 5 – Error handling:** Client validation errors, API 503 alert, network abort alert, invalid route 404 page.
- **Responsive sweep:** Verifies `scrollWidth <= clientWidth` across `1920×1080`, `1440×900`, `1366×768`, `1024×768`, `768×1024`, `430×932`, `390×844`, and `360×800`.
