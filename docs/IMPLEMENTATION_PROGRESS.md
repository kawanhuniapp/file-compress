# IMPLEMENTATION_PROGRESS.md — KawanHuni

> Phase 0 status record. Update after every completed development batch.
> Screen counts reference SCREEN_INVENTORY.md (578 screens / 20 module groups).

**Last updated:** 2026-12-31 · **Current phase:** Phase 0 complete (audit) → Phase 1 not started

---

## Phase Overview

| Phase | Scope | Status | Notes |
|---|---|---|---|
| 0 — Repository Audit | Docs read, 578 screens inventoried, risks identified | ✅ Complete | See PROJECT_AUDIT.md; secrets rotation flagged CRITICAL |
| 1 — Foundation | Next.js + tokens + component library + route shells + link map | ⬜ Not started | Planned first batch: tokens, fonts, Button/Card/Input/Badge, public/partner/admin shells |
| 2 — Database & Backend | Drizzle migrations (Supabase + Neon), media pipeline, listings API | ⬜ Not started | Requires: rotated credentials (or staging branch DBs) |
| 3 — Auth & RBAC | OTP login, sessions, multi-role profiles, PINs, guards | ⬜ Not started | Requires: role enum sign-off (audit §12.2) |
| 4 — Core App | Public + seeker + partner dashboards + listing mgmt (~120 screens) | ⬜ Not started | MVP scope pending confirmation (audit §12.3) |
| 5 — Transactions | Bookings, invoices, payment verification, chats, notifications | ⬜ Not started | Requires: payment gateway choice |
| 6 — Ecosystem Batches | Resident → kost ops → KPR tools → agency/agent → hotel PMS → B2B → admin → long tail | ⬜ Not started | ~458 remaining screens; behind feature flags |
| 7 — Mobile & PWA | Responsive pass on shipped routes, manifest, SW, offline queue | ⬜ Not started | |
| 8 — QA | Vitest/RTL/Playwright, visual regression vs screenshots | ⬜ Not started | 54 screens lack screenshot references |
| 9 — Deployment | Vercel prod, envs, health checks, monitoring | ⬜ Not started | Blocked by secret rotation |

---

## Completed Modules

### Phase 0 — Repository Audit (2026-12-31)
- ✅ Cloned and extracted the design archive (588 entries → 578 screens + 6 docs + 4 asset dirs)
- ✅ Read all 6 specification documents (design system, database/API architecture, developer handoff, tri-storage guide, 2 SQL migrations)
- ✅ Full screen inventory: 578 screens classified (20 module groups, roles, platform via measured screenshot width, proposed routes) → SCREEN_INVENTORY.md
- ✅ Link-graph analysis: 2,369 internal links, 100% broken by archive restructure; 384/398 targets re-mappable → canonical link map planned for Phase 1
- ✅ Duplicate detection: 0 exact-duplicate HTML files (all variants are genuine desktop/mobile or alternate versions)
- ✅ Role taxonomy reconciliation proposal (14 canonical roles + synonym mapping) → PROJECT_ARCHITECTURE.md §4
- ✅ Schema inconsistency register (kost_type, subscriptions, geography, booking statuses, role enums) with [DECISION] resolutions
- ✅ Security finding: live Neon password + Supabase keys committed in 4 markdown docs — rotation required before Phase 2/9
- ✅ PROJECT_AUDIT.md, PROJECT_ARCHITECTURE.md, SCREEN_INVENTORY.md, IMPLEMENTATION_PROGRESS.md (this file)

## In Progress

- None (awaiting Phase 1 kickoff / open questions below)

## Pending

All Phase 1–9 work — see phase table above and PROJECT_ARCHITECTURE.md §11 for the sequence rationale.

---

## Known Issues / Bugs

| # | Severity | Issue | Owner | Mitigation |
|---|---|---|---|---|
| 1 | 🔴 Critical | Live Neon connection string (password) + Supabase project URL/anon key committed in docs (`arsitektur_database_api_kawanhuni.md`, `panduan_integrasi_handoff_developer.md`, `panduan_backend_api_tri_storage_pemula.md`, `migrasi_sql_awal_neon_foto_upload.md`) | Product owner | Rotate both immediately; scrub history or treat repo as compromised for those credentials; use only rotated env values |
| 2 | 🟠 High | All 2,369 inter-screen links in the design exports are broken by the archive restructure (`../kebab-dir/Pascal.html` vs `snake_dir/code.html`) | Engineering | Build `config/stitch-links.ts` canonical map in Phase 1 |
| 3 | 🟠 High | Role enum divergence: migration DDL (7 roles) vs architecture doc (14) vs handoff tables (~40 names) | Product owner + engineering | Adopt 14-role canonical list + synonyms (PROJECT_ARCHITECTURE.md §4); sign-off needed before Phase 3 |
| 4 | 🟠 High | `kost_type` DDL (3 values) contradicts handoff/designs (5 values incl. keluarga, umum) | Engineering | Adopt 5-value enum (DECISION logged) |
| 5 | 🟠 Medium | Subscription plan codes vs price points inconsistent between DDL and docs/landing design | Product owner | Reconcile in `subscription_packages` seed (DECISION logged) |
| 6 | 🟠 Medium | `properties.city TEXT` (DDL) vs `city_id FK` (architecture doc) | Engineering | FK model adopted (DECISION logged) |
| 7 | 🟡 Medium | 54 screens have no screenshot reference (newest batches) | QA | `code.html` as sole acceptance reference; flag in QA_REPORT.md |
| 8 | 🟡 Low | 28 mobile screens live in dirs without `_mobile` suffix (`*_kawanhuni` batch) | Engineering | Inventory classifies by measured width; don't trust suffixes |
| 9 | 🟡 Low | Handoff references non-existent files (`components/*.html`, `DESIGN.md`, `tailwind.config.js`, `docs/migrasi_sql_*.md`) | Engineering | Tokens extracted from inline HTML config (verified identical across files) |

---

## Dependencies / Blockers

- **Secret rotation** (Neon + Supabase) — blocks Phase 2 staging connection and Phase 9 deploy; does NOT block Phases 1–4 scaffolding with placeholder env + local Postgres
- **Role enum sign-off** — blocks Phase 3 RBAC implementation
- **MVP scope confirmation** (proposed ~120-screen core) — blocks Phase 4 batch ordering
- **Payment gateway vendor** — blocks Phase 5 payment endpoints (structure can be built behind interface)
- **WhatsApp OTP gateway vendor** — blocks real OTP delivery (dev mode uses console OTP)
- **Production domain** — blocks SEO metadata module and PWA origins

---

## Testing Status

| Area | Status |
|---|---|
| Design token extraction | Not started (Phase 1) — parity unit test planned |
| Unit / component / E2E | Not started (Phase 8) |
| Visual regression vs `screen.png` | Not started (Phase 8) |
| RBAC matrix tests | Not started (Phase 8, release blocker) |

---

## Next Development Priorities (Phase 1 backlog)

1. `create-next-app` + TS strict + ESLint/Prettier + path aliases; branch `feat/phase-1-foundation`
2. `tailwind.config.ts` with tokens extracted 1:1 from design system YAML (+ parity unit test)
3. Poppins/Inter via `next/font`; Material Symbols webfont; Lucide mapping table
4. shadcn/ui init; re-skin Button/Card/Input/Badge/Typography to Stitch markup (`data-component-*` parity)
5. Route shells: `(public)` header, `(partner)` sidebar, `(admin)` top-tabs, mobile bottom-nav
6. `config/stitch-links.ts` canonical link map (from SCREEN_INVENTORY.md data)
7. Env schema (Zod) + `.env.example` with placeholders only
8. PWA manifest skeleton + Lighthouse CI baseline
9. Docs: `DESIGN_IMPLEMENTATION.md`, `ENVIRONMENT_SETUP.md` drafts
