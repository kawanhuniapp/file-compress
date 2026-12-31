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
bash scripts/extract-logo.sh   # extracts public/logo.jpg + app/icon.jpg from the design archive
```

Binary assets (logo JPEG) are not committed via the GitHub content API; they are
recovered deterministically from `stitch_complete_project_build_under_20MB.tar.xz`
in the repository root.

## 3. Environment variables

```bash
cp .env.example .env.local
```

| Variable | Required | Notes |
|---|---|---|
| `NEON_DATABASE_URL` | Yes (live data) | Pooled Neon connection, `sslmode=require`. **The credential printed in the legacy design docs is burned — rotate it in the Neon dashboard before use** (PROJECT_AUDIT.md risk #1). Without this variable the app runs on the bundled canonical seed dataset and `/api/health` reports `bundled-seed`. |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Phase 3 | Supabase Auth (login/OTP). |
| `SUPABASE_SERVICE_ROLE_KEY` | Phase 3 | Server-only; enables `/api/v1/auth/login` (currently a 501 stub). |
| `R2_*` | Phase 2 | Cloudflare R2 media pipeline (presign/confirm). Placeholders ship in `.env.example`. |

`next.config.mjs` uses `output: "standalone"` for portable deployments.

## 4. Database (Neon PostgreSQL)

The live database already runs the baseline schema + demo seed:

```bash
# Baseline (already applied on the live DB — idempotent, safe to re-run)
psql "$NEON_DATABASE_URL" -f drizzle/neon/0001_init_baseline.sql

# Canonical demo listings (idempotent: ON CONFLICT / NOT EXISTS guards)
psql "$NEON_DATABASE_URL" -f drizzle/neon/0002_seed_demo_listings.sql
```

Seeded content: 8 listings across all 6 Sulawesi provinces (from the Stitch
designs' own PROPERTIES data), 11 unit types, 39 room-dimension records,
22 media rows, 3 instant-survey slots. Partner identities are logical UUID
references resolved via `content/partners.json` until the Supabase partner
registry is wired (Phase 3).

## 5. Run

```bash
npm run dev        # http://localhost:3000
npm run build      # production build (SSG: landing, search, 8 detail pages, masuk, mitra)
npm start          # serve production build
```

Data source verification:

```bash
curl -s localhost:3000/api/health
# {"status":"ok","dataSource":"neon"...}   ← live database
# {"status":"ok","dataSource":"bundled-seed"...} ← fallback (env not set / unreachable)
```

## 6. Verify the app locally

| Check | Command |
|---|---|
| Landing renders featured listings | `curl -s localhost:3000/ \| grep "Properti Pilihan"` |
| Detail page (room dims + units) | open `/detail-properti/kost-putri-harmoni-palu-selatan` |
| API v1 search | `curl -s "localhost:3000/api/v1/properties?tipe=kost&provinsi=Sulawesi%20Tengah"` |
| API v1 detail | `curl -s localhost:3000/api/v1/properties/kost-putri-harmoni-palu-selatan` |
| Auth stub (501 + instructions) | `curl -s -X POST localhost:3000/api/v1/auth/login -H 'Content-Type: application/json' -d '{"mode":"email","email":"a@b.com","password":"12345678"}'` |

## 7. Known setup limitations

- **Supabase auth not configured** — `POST /api/v1/auth/login` answers 501 with
  setup instructions instead of pretending to authenticate (no fake tokens).
- **R2 media pipeline not configured** — listing photos use stable OSS-hosted
  reference URLs recorded in `media_assets_r2`; presigned upload endpoints land
  in Phase 2.
- **Rotating the burned Neon credential** changes the connection string — update
  `NEON_DATABASE_URL` everywhere it is used (never in the repo; env only).
