# Grexotix Edutech LLP — Official Corporate Website

Custom-coded corporate website for **Grexotix Edutech LLP** (`https://grexotix.com`), built with **React + Vite + Tailwind CSS**, a **Node.js + Express REST API**, **MySQL**, and **cPanel Passenger** deployment support.

## Structure

- `frontend/` — React 19 + Tailwind CSS v4 corporate site, Campus to Corporate flagship experience (all 15 programs + 15 individual program detail pages), 13 IT service pages, Schools curriculum, Skill Hub (45 courses), Innovation Lab (21 R&D tracks), Careers & Internships, Our Network (23 clients + 5 partners), Blog, FAQs, legal pages, and protected `/admin` portal.
- `backend/` — CommonJS Express 4 REST API (`app.js` cPanel entry point) with Zod v4 boundary validation, `mysql2` parameterized queries, Helmet headers, strict CORS allowlist, rate limiting, spam honeypot + `Idempotency-Key` deduplication, bcryptjs (12 rounds), MySQL-backed `httpOnly` session cookies, Nodemailer SMTP notifications, and CSV export formula-injection sanitization.
- `database/schema.sql` — MySQL 8 / MariaDB 10.6+ schema.
- `DEPLOYMENT_CPANEL.md` — Step-by-step cPanel production deployment guide.

## Local Development

### 1. Database
Create a local MySQL database and import `database/schema.sql`:
```bash
mysql -u root -p grexotix < database/schema.sql
```

### 2. Backend (`http://localhost:5000`)
```bash
cd backend
cp .env.example .env   # fill DB_*, SESSION_SECRET, IP_HASH_SALT, optional SMTP_*
npm install
npm run dev
```

Create an admin account (optional for local admin testing):
```bash
ADMIN_NAME="Admin" ADMIN_EMAIL="admin@grexotix.com" ADMIN_PASSWORD="YourStrongPassword123!" npm run admin:create
```

### 3. Frontend (`http://localhost:5173`)
```bash
cd frontend
npm install
npm run dev
```
The Vite dev server proxies `/api` to `http://localhost:5000`.

### 4. Tests & Production Build
```bash
npm test --prefix backend
npm run build --prefix frontend
```
