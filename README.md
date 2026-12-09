# YYSEF NIGERIA LIMITED — Corporate Web Platform & RFQ Portal

Production-ready full-stack corporate web application for **YYSEF NIGERIA LIMITED** (`yysef.ng` and `yysef.com.ng`), serving B2B, industrial, commercial, and government procurement clients across six core divisions:

1. **Oil & Gas** — Bulk AGO (diesel), PMS, DPK product sales, commercial distribution, and stainless tanker haulage sourced from licensed partner depots/refineries (no owned refinery or depot).
2. **Transportation & Logistics** — Flatbed, tanker, container, and multi-axle low-bed interstate haulage with GPS corridor monitoring.
3. **Heavy Machinery Rentals** — Excavators, bulldozers, motor graders, forklifts, dump trucks, oil tankers, water tankers, and flatbeds filterable by category, tonnage, and operator availability.
4. **Construction & Infrastructure** — Civil engineering, roadworks, industrial warehouses, commercial structures, and residential builds with a filterable portfolio.
5. **Import & Export** — Form M / PAAR / SONCAP customs clearing, freight forwarding, agro-commodities, and solid minerals export support.
6. **Manufacturing** — Precision plastic injection molds, high-tensile steel iron rods (rebar), roofing sheets, and core building materials.

---

## Project Structure

```text
├── db.js                       # PostgreSQL pg.Pool setup (Neon/Render SSL ready)
├── server.js                   # Express server, Helmet, CORS, static serving, graceful shutdown
├── schema.sql                  # PostgreSQL tables, indexes, and sample seed data
├── routes/
│   └── api.js                  # Modular API routes (/health, /machinery, /projects, /media, /quotes)
├── lib/
│   ├── domain.js               # Pure validation, filtering, reference code generator, fallback seed
│   └── domain.test.js          # Unit tests via node:test
├── public/
│   ├── index.html              # Responsive HTML5 corporate frontend
│   ├── css/styles.css          # Production corporate stylesheet
│   ├── js/mediaConfig.js       # Centralized filler media registry (single-file swap)
│   ├── js/app.js               # Interactive catalog filters, division tabs & dynamic RFQ form
│   └── assets/
│       └── corporate-profile.pdf # Placeholder PDF (replace with final company brochure)
├── .env.example                # Environment variable template (never commit real .env)
└── package.json
```

---

## 1. Local Setup & Installation

### Prerequisites
- **Node.js 20+** (Node 22 recommended; uses native `node --watch` and `node --test`)
- **PostgreSQL 15+** (local instance or cloud PostgreSQL such as **Neon**)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
```bash
cp .env.example .env
```
Edit `.env` and set your PostgreSQL connection string and allowed origins:
```env
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
PGSSLMODE=require
CORS_ORIGINS=https://yysef.ng,https://www.yysef.ng,https://yysef.com.ng,http://localhost:3000
```

> **Note:** If `DATABASE_URL` is temporarily left blank during UI evaluation, the Express server automatically serves deterministic seed data from `lib/domain.js` and stores preview RFQs in memory so every endpoint continues working cleanly.

### Step 3: Initialize PostgreSQL Schema & Seed Data
Run `schema.sql` against your Neon or local PostgreSQL database using `psql`:
```bash
psql "$DATABASE_URL" -f schema.sql
```
This creates `media_assets`, `machinery_rentals`, `projects`, and `quote_requests`, adds query indexes, and inserts idempotent sample machinery, project, and media records.

### Step 4: Run Locally
```bash
# Development (auto-reloads on file edits)
npm run dev

# Production mode
npm start

# Run pure-logic unit tests
npm test
```
Visit `http://localhost:3000` in your browser.

---

## 2. Testing the API Endpoints

```bash
# Health check & PostgreSQL connectivity status
curl http://localhost:3000/api/health

# Heavy machinery catalog (supports ?category=, ?tonnageRange=, ?operatorAvailable=true)
curl "http://localhost:3000/api/machinery?category=Excavators&tonnageRange=20-35"

# Projects portfolio (supports ?category= and ?status=Completed|Ongoing)
curl "http://localhost:3000/api/projects?status=Ongoing"

# Centralized media registry
curl http://localhost:3000/api/media

# Submit a dynamic Quote Request (RFQ)
curl -X POST http://localhost:3000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "division": "Heavy Machinery Rentals",
    "companyName": "Atlantic Civil Works Ltd",
    "contactName": "Chinedu Okafor",
    "email": "c.okafor@atlanticcivil.ng",
    "phone": "+2348035550192",
    "siteState": "Lagos",
    "timelineOrDuration": "Monthly (30 Days)",
    "dynamicDetails": {
      "machineType": "CAT 320D Hydraulic Crawler Excavator",
      "tonnageCapacity": "21.5 Tons",
      "rentalDuration": "Monthly Contract (30+ Days)",
      "operatorPreference": "With Certified Operator"
    }
  }'
```

---

## 3. Swapping Filler Media & Corporate Profile PDF

### Replacing Filler Images / Videos
All hero banners, division showcases, machinery cards, and project thumbnails resolve by semantic `media_key`:
1. **Frontend Central Registry**: Edit the `url` and `altText` fields inside `public/js/mediaConfig.js`.
2. **PostgreSQL Mirror**: Update the matching `url` in `media_assets` (or `schema.sql`) so API-hydrated media matches your CDN/object storage URLs automatically.

### Adding Your Final Corporate Profile PDF
Replace the placeholder file at:
```text
public/assets/corporate-profile.pdf
```
Every **"Download Corporate Profile (PDF)"** button in the header, hero, division showcase, about section, and footer points to `/assets/corporate-profile.pdf`.

---

## 4. Production Deployment (Neon + Render + `.ng` / `.com.ng`)

### Step A: Provision PostgreSQL on Neon
1. Create a project in [Neon](https://neon.tech).
2. Copy the pooled connection string (`postgresql://...?sslmode=require`).
3. Run `psql "<NEON_DATABASE_URL>" -f schema.sql` once to create tables and seed data.

### Step B: Deploy Backend & Frontend on Render
1. Push this repository to GitHub/GitLab (ensure `.env` is ignored via `.gitignore`).
2. In Render, create a **New Web Service** connected to your repository:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. Add Environment Variables in Render:
   - `NODE_ENV=production`
   - `DATABASE_URL=<your Neon connection string>`
   - `PGSSLMODE=require`
   - `CORS_ORIGINS=https://yysef.ng,https://www.yysef.ng,https://yysef.com.ng`
   - Optional: `NOTIFY_WEBHOOK_URL` or `SMTP_*` variables for live RFQ alerts.

### Step C: Link `yysef.ng` and `yysef.com.ng`
1. In Render **Settings → Custom Domains**, add `yysef.ng`, `www.yysef.ng`, and `yysef.com.ng`.
2. In your `.ng` / `.com.ng` domain registrar DNS panel:
   - Set an `A` / `ALIAS` record for `@` (`yysef.ng`) pointing to the Render IP/target shown in Render's dashboard.
   - Set a `CNAME` record for `www` pointing to `<your-service>.onrender.com`.
   - Configure `yysef.com.ng` either as a custom domain alias on Render or via a `301` redirect to `https://yysef.ng`.
3. Render automatically provisions TLS/SSL certificates once DNS propagates.
