# Grexotix Website — Test Execution Report (Final Launch Release)

**Executed:** 2026-12-16  
**Environment:** Windows PowerShell 5.1, Node.js `v26.13.1`, Vitest `v5.1.2`, Supertest, Playwright Chromium  
**Branch / Repo:** `main` (`https://github.com/praveepraveen012-cell/Grexotix.git`)

---

## Summary Results

| Suite | Command | Result | Coverage |
|---|---|---|---|
| **Frontend Unit Tests** | `npm run test:coverage --prefix frontend` | **29 / 29 passed** (4 files) | **84.39%** Stmts, **74.82%** Branch, **80.64%** Funcs, **87.10%** Lines |
| **Backend Unit & API Integration** | `npm run test:coverage --prefix backend` | **57 / 57 passed** (6 files) | **88.44%** Stmts, **82.63%** Branch, **96.51%** Funcs, **88.44%** Lines |
| **Playwright E2E + Responsive Sweep** | `npx playwright test --reporter=list` | **6 / 6 passed** (Chromium) | 10 viewports (`1920`, `1600`, `1440`, `1366`, `1024`, `768`, `430`, `390`, `375`, `360px`) |
| **Production Build** | `npm run build` | **Passed** (`vite build`, 0 errors) | 48 JS/CSS output chunks, gzipped |
| **Static Asset & Link Audit** | `qa_launch.mjs` | **Passed** | 37/37 image refs valid, 0 missing images, 0 dead `#` links, 0 `/get-a-quote` refs, `robots.txt` & `sitemap.xml` present |

---

## Key Verified Behaviors

1. **Official Brand Palette & Typography:** Deep Aubergine (`#81017E`), Dark Plum (`#3B123B`), Soft Lavender (`#F2E8F3`), Warm Off-white (`#FAF8FA`), Charcoal (`#24212A`), Teal Accent (`#168C88`), gradient `linear-gradient(110deg, #3B123B 0%, #81017E 100%)`, Montserrat headings/nav/buttons, Century Gothic (`Questrial` web fallback) body, `max-width: 1500px` balanced container.
2. **Navigation & Routing:** Exact 11-item header order (`About Us` [2 items], `Services` [nested IT Services / Education & Training / Consulting flyout], `Education & Training`, `Innovation Lab` [2 items], `Our Products`, `Skill Hub`, `Careers & Internships`, `Our Network` [direct], `VSR` [direct], `Testimonials` [direct], `Contact Us`). `Register for Events` removed from header; `/get-a-quote` returns 404.
3. **Homepage:** 8 service slides (`Web Dev`, `Design`, `Meta Ads`, `SEO`, `AI Agents`, `Products`, `Education`, `Consulting`) with small boxed eyebrow removed; stat updated to `Serving in 10 Countries`; `Consulting Practice` button removed from Who We Are; 8 square/near-square Core Services blocks (4×2 desktop); AI checkmarks replaced with domain line icons; Education heading/content updated to `School to Corporate Teams` (no Pre-KG); AR/VR removed from homepage Innovation Lab; Skill Hub track pills & quick-access strip removed; `01`–`04` numbers removed from Why Choose Grexotix; 3-logo large client carousel replaces static 24-logo grid; `Our Associates` & `Platforms We Build With` removed from homepage.
4. **Inner Pages:** `Services` (3 primary cards + full directory moved to `/services/it-services`), `Innovation Lab` (2 wing cards), `Our Network` (exact 3 sections: Our Global Collaboration → Our Associates [`Sowfihost`, `PhonePe`, `The Edge Rank Media`] → Prestigious Clients carousel), `Our Achievement` (Media Innovator Awards 2026 linked to `https://www.corporatevision-news.com/winners/grexotix-edutech-llp-2/`, pending warning removed), `Contact Us` (`Get Directions` & `Chat on WhatsApp` removed, Follow Us icons: Facebook, LinkedIn, Instagram, unlinked YouTube).
5. **Security & Backend API (Mocked DB/SMTP):** Zod v4 validation, Helmet headers, strict CORS allowlist, rate limiting (`429` verified with explicit 15s test timeout for 11 bcrypt rounds), honeypot + idempotency deduplication, `multer` PDF/DOC/DOCX resume upload with magic-byte validation, `requireAuth` admin protection, CSV formula-injection neutralization.
6. **Visual Screenshots Inspected (`tests/reports/screenshots/`):**
   - `launch-home-1440.png` & `launch-home-full-1440.png` (fixed blank-reveal & hero tab overhang)
   - `launch-about-1440.png`
   - `launch-services-1440.png`
   - `launch-innovation-1440.png`
   - `launch-network-1440.png`
   - `launch-achievement-1440.png`
   - `launch-contact-1440.png`
   - `home-mobile-390.png`

---

## Not Verified in This Local Sandbox

- **Live MySQL / MariaDB connection & schema import:** No local `mysql`/`mariadb` binary installed; database pool and query execution were tested via mocks. Must be verified on cPanel MySQL.
- **Live SMTP email delivery:** Verified via mocked `nodemailer` transport only; live inbox delivery depends on cPanel SMTP credentials in `backend/.env`.
- **Live Google Maps iframe rendering:** Iframe `src` and `Open in Google Maps` URL verified in DOM/unit/E2E tests; map tile rendering was offline-blocked in sandbox DNS.
- **Corporate Vision News award page body:** `https://www.corporatevision-news.com/winners/grexotix-edutech-llp-2/` returned a Cloudflare HTTP 403 challenge to automated requests; only verified listing link & company/award title are displayed (no fabricated category or citation text).
- **Live cPanel Passenger startup, HTTPS SSL & DNS:** Must be tested directly on production cPanel hosting.
