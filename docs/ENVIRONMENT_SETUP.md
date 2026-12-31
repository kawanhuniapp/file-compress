# ENVIRONMENT_SETUP.md — KawanHuni

> Setup runbook for `kawanhuni-app/` (Next.js 15 App Router, Node ≥ 20).

## 1. Prerequisites

| Tool | Version | For |
|---|---|---|
| Node.js | ≥ 20 (LTS) | dev & build |
| npm | ≥ 10 | package install |
| PostgreSQL client (`psql`) | ≥ 15 | running migrations |

## 2. Install & one-time asset extraction

```bash
cd kawanhuni-app
npm install
bash scripts/extract-logo.sh   # extracts public/logo.jpg + app/icon.jpg AND generates PWA icons (needs Pillow)
```

Binary assets (logo JPEG, PWA icons) are not committed via the GitHub content API; they are
recovered deterministically from `stitch_complete_project_build_under_20MB.tar.xz`
in the repository root.

## 3. Environment variables

```bash
cp .env.example .env.local
```

| Variable | Required | Notes |
|---|---|---|
| `NEON_DATABASE_URL` | Yes (live data + server-side favorites/booking status) | Pooled Neon connection, `sslmode=require`. **The credential printed in the legacy design docs is burned — rotate it in the Neon dashboard before use** (docs/SECURITY_ROTATION.md). Without this variable the app runs on the bundled canonical seed dataset, `/api/health` reports `bundled-seed`, and `/api/v1/favorites` + `/api/v1/bookings/status` answer 503 (client favorites stay device-local). |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional (override) | Supabase email auth is **live** via the browser SDK. The URL + publishable key are public-by-design values; `lib/supabase/public-config.ts` carries the project's own values as fallback so auth works out of the box. Set these only to point at a different Supabase project. |
| `SUPABASE_SERVICE_ROLE_KEY` | Phase 3 full | Server-only; enables `user_profiles` sync & admin operations. |
| `R2_*` | Phase 2 rest | Cloudflare R2 media pipeline (presign/confirm). `POST /api/v1/media/presign` validates the contract and answers 501 + setup instructions until set. |
| `WA_OTP_GATEWAY_URL` / `WA_OTP_GATEWAY_KEY` | Phase 3 (OTP) | WhatsApp OTP gateway (6 digits / 180 s / 60 s cooldown). `POST /api/v1/otp/request` answers 501 until set. |
| `NEXT_PUBLIC_APP_URL` | Optional | Canonical site URL for sitemap/robots; defaults to the preview deployment. |

`next.config.mjs` uses `output: "standalone"` for portable deployments.

## 4. Database (Neon PostgreSQL)

The live database already runs the baseline schema + demo seed:

```bash
# Baseline (already applied on the live DB — idempotent, safe to re-run)
psql "$NEON_DATABASE_URL" -f drizzle/neon/0001_init_baseline.sql

# Canonical demo listings (idempotent: ON CONFLICT / NOT EXISTS guards)
psql "$NEON_DATABASE_URL" -f drizzle/neon/0002_seed_demo_listings.sql

# Seeker favorites (already applied on the live DB — additive)
psql "$NEON_DATABASE_URL" -f drizzle/neon/0003_seeker_favorites.sql

# Booking receipt code for Cek Status (already applied — additive)
psql "$NEON_DATABASE_URL" -f drizzle/neon/0004_bookings_invoice_code.sql
```

Seeded content: 8 listings across all 6 Sulawesi provinces (from the Stitch
designs' own PROPERTIES data), 11 unit types, 39 room-dimension records,
22 media rows, 3 instant-survey slots. Partner identities are logical UUID
references resolved via `content/partners.json` until the Supabase partner
registry is wired (Phase 3).

## 5. Run

```bash
npm run dev        # http://localhost:3000
npm run build      # production build (SSG: landing, search, 8 detail pages, masuk, daftar, mitra, tentang-kami, pusat-bantuan, kebijakan-privasi, kalkulator-kpr, cek-status, offline)
npm start          # serve production build
```

Data source verification:

```bash
curl -s localhost:3000/api/health
# {"status":"ok","dataSource":"neon","authConfigured":true,...}   ← live database
# {"status":"ok","dataSource":"bundled-seed",...} ← fallback (env not set / unreachable)
```

## 6. Verify the app locally

| Check | Command |
|---|---|
| Landing renders featured listings | `curl -s localhost:3000/ \| grep "Properti Pilihan"` |
| Detail page (room dims + units) | open `/detail-properti/kost-putri-harmoni-palu-selatan` |
| API v1 search | `curl -s "localhost:3000/api/v1/properties?tipe=kost&provinsi=Sulawesi%20Tengah"` |
| API v1 detail | `curl -s localhost:3000/api/v1/properties/kost-putri-harmoni-palu-selatan` |
| API v1 by ids (favorites) | `curl -s "localhost:3000/api/v1/properties?ids=<uuid>"` |
| Register (real signup) | open `/daftar` — Supabase sends a confirmation email (or set the session when autoconfirm is on) |
| Login guard | `curl -s localhost:3000/api/v1/favorites` → 401 MISSING_TOKEN |
| Profile guard | `curl -s localhost:3000/api/v1/auth/profile` → 401 MISSING_TOKEN |
| Booking status (unknown code) | `curl -s "localhost:3000/api/v1/bookings/status?code=INV-KH-20270101-A1B2"` → 404 BOOKING_NOT_FOUND |
| OTP stub (501 + instructions) | `curl -s -X POST localhost:3000/api/v1/otp/request -H 'Content-Type: application/json' -d '{"whatsapp":"085150531024"}'` |
| Media presign stub | `curl -s -X POST localhost:3000/api/v1/media/presign -H 'Content-Type: application/json' -d '{"mime_type":"image/webp","file_size_bytes":12345}'` |

## 7. Auth behavior (Phase 3 slice — live)

- **Email signup + login are real** (Supabase browser SDK, publishable key).
  `/daftar` creates the account; the project requires email confirmation
  (`mailer_autoconfirm = false`), so the form shows "check your inbox" unless
  Supabase returns an immediate session. `/masuk` maps Supabase errors to
  honest Indonesian messages (wrong password, email not confirmed, rate limit).
- **WhatsApp OTP is honestly unavailable** — the tab explains the gateway
  requirement; `POST /api/v1/otp/request` is a documented 501 stub.
- **Favorites** work on every device via localStorage; when signed in AND
  Neon is reachable they sync to `seeker_favorites` (migration
  `0003_seeker_favorites.sql`, applied on the live DB). Without server
  storage the UI labels them "tersimpan di perangkat ini".
- **Saved searches** are device-local and labeled as such; account sync ships
  with the Phase 4 rest batch.

## 8. Known setup limitations

- **R2 media pipeline not configured** — listing photos use stable OSS-hosted
  reference URLs recorded in `media_assets_r2`; `POST /api/v1/media/presign`
  validates the contract and answers 501 with setup instructions.
- **Partner CRUD not active** — `POST /api/v1/partner/properties` validates the
  request shape and answers 501 until partner RBAC + R2 land (dashboard mitra
  stays demo-labeled).
- **Rotating the burned Neon credential** changes the connection string — update
  `NEON_DATABASE_URL` everywhere it is used (never in the repo; env only).
