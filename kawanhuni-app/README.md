# KawanHuni App — Platform Ekosistem Properti Sulawesi

Next.js (App Router) implementation of the KawanHuni property ecosystem, built
from the Google Stitch design export and the specification documents in this
repository (see `docs/PROJECT_AUDIT.md`, `docs/PROJECT_ARCHITECTURE.md`,
`docs/SCREEN_INVENTORY.md`).

## Implemented (Phase 1 foundation + Phase 2/3/4 slices)

| Area | Status |
|---|---|
| Design tokens (Tailwind, 1:1 dari `kawanhuni_design_system.md`) | ✅ |
| Landing `/` (hero search, trust pillars, properti pilihan, 6 provinsi, ekosistem, paket mitra, FAQ) | ✅ |
| Pencarian `/cari-properti` (filter provinsi/kategori/tujuan/jenis kost/rentang harga + keyword) + **simpan/terapkan pencarian tersimpan** | ✅ |
| Detail `/detail-properti/[slug]` (galeri, tipe kamar, ukuran ruangan, slot survei, CTA WhatsApp) | ✅ SSG ×8 |
| **Kalkulator** `/kalkulator-kpr` — cicilan anuitas + pajak akad (BPHTB/PPh/NPOPTKP per kota, parameter dari desain) | ✅ Real |
| **Cek Status Booking** `/cek-status` — lookup nyata ke Neon via kode kwitansi INV-KH (404 jujur bila tak dikenal) | ✅ Real |
| **Registrasi & login email nyata** `/daftar` + `/masuk` (Supabase browser SDK; error mapping jujur; WhatsApp OTP jujur belum tersedia) | ✅ Real |
| **Akun** `/akun` + `/akun/favorit` (sesi, keluar, favorit, pencarian tersimpan) | ✅ |
| **Favorit** — hati di kartu & detail; local-first + sinkronisasi `seeker_favorites` saat login + Neon aktif | ✅ |
| Halaman konten `/tentang-kami`, `/pusat-bantuan`, `/kebijakan-privasi` (copy dari desain Stitch) | ✅ |
| Dashboard mitra `/mitra/dashboard` (mode demo berlabel jelas) | ✅ UI |
| REST API v1: properties (+`?ids=`), properties/[slug], auth/profile, favorites (GET/POST/DELETE, Bearer), bookings/status, auth/login (stub jujur), otp/request (stub), media/presign (stub validatif), partner/properties (stub validatif), health | ✅ |
| **PWA lengkap**: manifest + ikon 192/512/maskable + service worker offline shell + `/offline` + sitemap + robots + **bottom nav mobile** | ✅ |
| Data: Neon PostgreSQL live + fallback seed kanonis | ✅ |

## Data flow (tri-storage, Phase 2 slice)

- **Primary:** Neon PostgreSQL (`lib/db/neon.ts`) — listings, unit types, room
  dimensions, media, survey slots, seeker favorites. Configured via
  `NEON_DATABASE_URL`.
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
psql "$NEON_DATABASE_URL" -f drizzle/neon/0003_seeker_favorites.sql   # additive (applied on the live DB)
psql "$NEON_DATABASE_URL" -f drizzle/neon/0004_bookings_invoice_code.sql # additive (applied on the live DB)
```

See `docs/ENVIRONMENT_SETUP.md` and `docs/DEPLOYMENT_GUIDE.md` for the full
runbook, and `docs/IMPLEMENTATION_PROGRESS.md` for what is done vs pending
(570+ screens remain, batched by module group).
