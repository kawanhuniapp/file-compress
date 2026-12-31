# KawanHuni App — Platform Ekosistem Properti Sulawesi

Next.js (App Router) implementation of the KawanHuni property ecosystem, built
from the Google Stitch design export and the specification documents in this
repository (see `docs/PROJECT_AUDIT.md`, `docs/PROJECT_ARCHITECTURE.md`,
`docs/SCREEN_INVENTORY.md`).

## Implemented (Phase 1 foundation + Phase 4 core slice)

| Area | Status |
|---|---|
| Design tokens (Tailwind, 1:1 from `kawanhuni_design_system.md`) | ✅ |
| Landing `/` (hero search, trust pillars, properti pilihan, 6 provinsi, ekosistem, paket mitra, FAQ) | ✅ |
| Pencarian `/cari-properti` (filter provinsi/kategori/tujuan + keyword, client-side) | ✅ |
| Detail `/detail-properti/[slug]` (galeri, tipe kamar interaktif, tabel ukuran ruangan, fasilitas, kartu mitra, slot survei, CTA WhatsApp) | ✅ SSG |
| Masuk `/masuk` (form email/WhatsApp; endpoint mengembalikan 501 + instruksi setup hingga Supabase dikonfigurasi) | ✅ UI |
| Dashboard mitra `/mitra/dashboard` (shell sidebar navy, stat, tabel properti — mode demo berlabel jelas) | ✅ UI |
| REST API v1 (`/api/v1/properties`, `/api/v1/properties/[slug]`, `/api/v1/auth/login` stub, `/api/health`) | ✅ |
| PWA manifest | ✅ |
| Data: Neon PostgreSQL live + fallback seed kanonis | ✅ |

## Data flow (tri-storage, Phase 2 slice)

- **Primary:** Neon PostgreSQL (`lib/db/neon.ts`) — listings, unit types, room
  dimensions, media, survey slots. Configured via `NEON_DATABASE_URL`.
- **Fallback:** `content/seed-listings.json` — the canonical demo dataset
  generated from the live database seed (`drizzle/neon/0002_seed_demo_listings.sql`).
  Used when the env var is absent (e.g. the public preview deployment) so the
  app degrades gracefully. `/api/health` always reports the active source.
- Media photos are stable OSS-hosted reference URLs recorded in
  `media_assets_r2` (R2 object keys are prepared per the tri-storage design;
  presigned upload lands in Phase 2).

## One-time setup

```bash
npm install
bash scripts/extract-logo.sh   # extracts public/logo.jpg + app/icon.jpg from the design archive
cp .env.example .env.local     # fill in NEON_DATABASE_URL (rotate the committed credential first!)
npm run dev
```

## Migrations (Neon)

```bash
psql "$NEON_DATABASE_URL" -f drizzle/neon/0001_init_baseline.sql      # already applied on the live DB
psql "$NEON_DATABASE_URL" -f drizzle/neon/0002_seed_demo_listings.sql # idempotent seed (8 listings)
```

See `docs/ENVIRONMENT_SETUP.md` and `docs/DEPLOYMENT_GUIDE.md` for the full
runbook, and `docs/IMPLEMENTATION_PROGRESS.md` for what is done vs pending
(570+ screens remain, batched by module group).
