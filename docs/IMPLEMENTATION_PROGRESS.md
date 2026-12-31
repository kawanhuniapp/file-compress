# IMPLEMENTATION_PROGRESS.md — KawanHuni

> Phase status record. Update after every completed development batch.
> Screen counts reference SCREEN_INVENTORY.md (578 screens / 20 module groups).

**Last updated:** 2027-01-01 · **Current phase:** Phase 1 complete + Phase 2/4/5 first slices live · app deployed

**Live preview:** https://kawanhuni-g59q.zai-ai.site (ZCode Sites, no secrets — bundled seed dataset; live DB data baked at build)

---

## Phase Overview

| Phase | Scope | Status | Notes |
|---|---|---|---|
| 0 — Repository Audit | 578 screens inventoried, risks identified | ✅ Complete | PROJECT_AUDIT.md; Neon + Supabase credential rotation still pending |
| 1 — Foundation | Next.js + tokens + components + route shells | ✅ Complete | `kawanhuni-app/` — tokens 1:1, fonts, primitives, PWA manifest, typecheck clean |
| 2 — Database & Backend | Neon live + seed + API v1 | 🟡 First slice | Live Neon seeded (8 listings); API v1 properties/detail/health live; media presign + auth integration pending |
| 3 — Auth & RBAC | Supabase auth, OTP, sessions, PINs | ⬜ Not started | `/api/v1/auth/login` ships as honest 501 stub with setup instructions |
| 4 — Core App | Public + seeker + partner dashboards | 🟡 First slice | Landing, search, detail (SSG ×8), login UI, partner dashboard shell live |
| 5 — Transactions | Bookings, invoices, payments, chats | ⬜ Not started | CTA flows point to WhatsApp (documented interim behavior) |
| 6 — Ecosystem Batches | ~458 remaining screens | ⬜ Not started | Batched by module group; behind feature flags |
| 7 — Mobile & PWA | Responsive + manifest + SW | 🟡 Partial | Responsive layouts + manifest live; service worker + offline queue pending |
| 8 — QA | Vitest/RTL/Playwright | ⬜ Not started | Manual verification done this batch (see below) |
| 9 — Deployment | Preview live; Vercel runbook ready | 🟡 Preview | DEPLOYMENT_GUIDE.md |

---

## Completed Modules

### Phase 0 — Repository Audit (2026-12-31)
- ✅ 578 screens classified → SCREEN_INVENTORY.md; architecture + risks documented
- ✅ Critical finding: burned Neon/Supabase credentials in docs (rotation pending)

### Phase 1 — Foundation (2026-12-31)
- ✅ `kawanhuni-app/` scaffolded: Next.js 15 App Router + TS strict + Tailwind
- ✅ `tailwind.config.ts` tokens 1:1 from design system (colors/radius/spacing/fonts incl. -mobile variants/motion)
- ✅ Poppins + Inter via `next/font`; component primitives (Chip, ButtonPrimary, SectionHeading, PropertyCard, header, footer)
- ✅ PWA manifest (`app/manifest.ts`), 404 page, logo extracted from design archive (`scripts/extract-logo.sh`)

### Phase 2 slice — Database & API (2026-12-31)
- ✅ Live Neon verified (baseline schema already applied: 7 tables from `migrasi_sql_awal_neon_foto_upload.md`)
- ✅ `drizzle/neon/0001_init_baseline.sql` (verbatim baseline, committed) + `0002_seed_demo_listings.sql` (idempotent seed: 8 listings/6 provinces, 11 unit types, 39 room dims, 22 media, 3 survey slots — all canonical Stitch data)
- ✅ Additive `property_room_dimensions` table (architecture doc §D dimension model)
- ✅ Data layer `lib/data/listings.ts`: Neon primary + graceful fallback to bundled canonical seed; `/api/health` reports active source
- ✅ REST API v1: `GET /api/v1/properties` (filters: q/provinsi/kota/tipe/tujuan/kost_type/harga), `GET /api/v1/properties/[slug]`, `GET /api/health`
- ✅ `POST /api/v1/auth/login` stub — 501 + setup instructions (no fake auth)

### Phase 4 slice — Core screens (2026-12-31)
- ✅ Landing `/` — hero search, trust pillars, Properti Pilihan (DB), 6 provinsi, kategori, ekosistem, paket mitra, FAQ, footer
- ✅ Search `/cari-properti` — filters (provinsi/kategori/tujuan/kata kunci), empty state + reset
- ✅ Detail `/detail-properti/[slug]` — SSG ×8: galeri, unit tabs interaktif, tabel ukuran ruangan, fasilitas, kartu mitra, slot survei, CTA WhatsApp + booking fee
- ✅ Login `/masuk` UI + partner dashboard `/mitra/dashboard` (demo-labeled)

### Deployment (2026-12-31)
- ✅ Stage: standalone build, 17.6 MB package, no secrets (verified)
- ✅ Live: https://kawanhuni-g59q.zai-ai.site — cloud health check passed; external verification: all routes 200, API OK, content grep-verified

### Verification performed this batch
- `next build` clean (typecheck + SSG); local `next start` all routes 200
- Rendered-content greps: unit names, room dimensions, partner names, prices present
- Live site: landing/detail/cari/masuk 200; `/api/health` OK; `/api/v1/properties?tipe=kost` returns 3 kosts
- Stage scanned for credential strings before upload (0 matches)

## In Progress

- Nothing active — next batch awaits decisions below

## Pending

- Phase 2 rest: R2 media presign/confirm endpoints, Supabase migrations (Drizzle), rate limiting, audit-log middleware
- Phase 3: Supabase auth (login/OTP/session/multi-role/PIN), RBAC matrix + tests
- Phase 4 rest: seeker account (favorit, pencarian tersimpan, notifikasi), listing CRUD mitra, quota
- Phase 5: bookings, invoices, payment verification, chats, agreements
- Phase 6–8: ecosystem batches behind feature flags; service worker; automated tests
- `config/stitch-links.ts` canonical link map (2,369 broken design hrefs)
- Package-lock.json is intentionally not committed (content-API size limits); `npm install` reproduces it — see ENVIRONMENT_SETUP.md

---

## Known Issues / Bugs

| # | Severity | Issue | Owner | Mitigation |
|---|---|---|---|---|
| 1 | 🔴 Critical | Burned Neon password + Supabase keys still in legacy docs; rotation pending | Product owner | Rotate in Neon/Supabase dashboards; update env values; docs kept for audit trail |
| 2 | 🟠 High | 2,369 inter-screen links broken by archive restructure | Engineering | `config/stitch-links.ts` planned (Phase 4 rest) |
| 3 | 🟠 High | Role enum divergence (7/14/~40) unresolved | Product owner | Sign-off needed before Phase 3 (PROJECT_ARCHITECTURE.md §4) |
| 4 | 🟠 Medium | Preview deployment serves bundled seed (no env injection on ZCode Sites) | — | By design; Vercel runbook in DEPLOYMENT_GUIDE.md serves live DB |
| 5 | 🟡 Medium | Login/auth not functional until Phase 3 | Engineering | Endpoint is an honest 501 stub with instructions |
| 6 | 🟡 Medium | Partner dashboard is demo-labeled, not session-scoped | Engineering | Phase 3 auth |
| 7 | 🟡 Low | Binary assets (logo.jpg) not in git; extracted via script from archive | Engineering | `scripts/extract-logo.sh` documented in README/ENVIRONMENT_SETUP |
| 8 | 🟡 Low | package-lock.json not committed | Engineering | Reproducible via npm install; lockfile too large for content API |

---

## Dependencies / Blockers

- **Secret rotation** — blocks real-traffic deployment + Supabase auth (Phase 3)
- **Role enum sign-off** — blocks Phase 3 RBAC
- **Payment gateway vendor** — blocks Phase 5 endpoints
- **WhatsApp OTP gateway vendor** — blocks real OTP delivery

---

## Testing Status

| Area | Status |
|---|---|
| Build + typecheck | ✅ Clean |
| Manual route verification (local + live) | ✅ All 200, content verified |
| Visual regression vs screenshots | ⬜ Phase 8 |
| Unit / E2E | ⬜ Phase 8 |

---

## Next Development Priorities

1. Rotate credentials → switch `.env.local` + Vercel env to rotated values
2. Phase 3 auth: Supabase email/OTP login + `user_profiles` sync + session guards
3. Phase 4 rest: seeker favorit/pencarian tersimpan; mitra listing CRUD (quota-aware) + upload foto via R2 presign
4. `config/stitch-links.ts` link map
5. Automated test baseline (Vitest + Playwright smoke on live routes)
