# PROJECT_AUDIT.md — KawanHuni Repository & Ecosystem Audit

> **Phase 0 deliverable** · Generated 2026-12-31
> Source: `github.com/kawanhuniapp/file-compress` @ commit `8e12462` (branch `main`, single commit)
> Design export: `stitch_complete_project_build_under_20MB.tar.xz` (24 MB → 588 extracted entries)

---

## 1. Repository Structure

The GitHub repository is **not an application repository** — it is a design-asset archive.

```
kawanhuniapp/file-compress (main @ 8e12462, 1 commit "Add files via upload")
├── README.md                                     # 1 line: "# file-compress"
└── stitch_complete_project_build_under_20MB.tar.xz   # 24 MB compressed design archive

stitch_complete_project_build/  (extracted)
├── kawanhuni_design_system.md                      # 9 KB  — design tokens (colors/typography/spacing/shapes/motion)
├── arsitektur_database_api_kawanhuni.md            # 59 KB — database schema + REST API spec (sections A–S)
├── panduan_integrasi_handoff_developer.md          # 55 KB — screen↔module↔endpoint handoff mapping (sections 1–13)
├── panduan_backend_api_tri_storage_pemula.md        # 17 KB — beginner guide: Supabase + Neon + R2 wiring
├── migrasi_sql_awal_supabase_mitra_r2.md           # 8.5 KB — Supabase DDL (mitra/user/e-KYC/SLA) + R2 upload flow
├── migrasi_sql_awal_neon_foto_upload.md            # 12 KB — Neon DDL (listings/media/bookings) + tri-storage map
├── <582 screen directories>                        # 578 with code.html + 4 asset dirs
│   └── <screen_name>/
│       ├── code.html    # self-contained Stitch export (Tailwind CDN + inline design tokens)
│       └── screen.png|jpeg|jpg   # reference screenshot (missing for 54 screens)
├── logo_kawanhuni/            # brand logo (JPEG, 399×399)
├── referensi_visual_1/        # visual reference board (inspiration collage)
├── referensi_visual_2/        # visual reference board (UI patterns)
└── image_7bfc7b.png/          # single shared image asset (PNG screenshot)
```

**Key structural facts:**

| Fact | Value |
|---|---|
| Screens with `code.html` | **578** |
| Screens with reference screenshot | 524 (502 `screen.png` + 19 jpeg/jpg) |
| Screens **missing** screenshot | 54 (mostly the newest 2026 ecosystem batches) |
| Desktop designs (screenshot width > 500 px) | 290 |
| Mobile designs (screenshot width ≤ 500 px) | 288 |
| Exact-duplicate `code.html` files | **0** (all variants are distinct) |
| Non-screen asset directories | 4 (`logo_kawanhuni`, `referensi_visual_1/2`, `image_7bfc7b.png`) |
| Existing application code | **None** — greenfield build |
| Git history | 1 commit, 1 branch (`main`), no tags |

Each `code.html` is a **self-contained page**: Tailwind CDN with an inline `tailwind.config` (the design tokens verbatim), Google Fonts (Poppins/Inter), Material Symbols, base64-embedded logo, and Stitch component annotations (`data-component-id`, `data-component-type`, `data-component-variant`, `data-design-text-token`).

---

## 2. Existing Technology & Dependencies

**In the design files (runtime deps of the exports):**

- Tailwind CSS via CDN (`cdn.tailwindcss.com?plugins=forms,container-queries`) with inline token config
- Google Fonts: Poppins (600/700), Inter (400/500/600), Material Symbols Outlined
- Static HTML only — no JavaScript logic, no framework, no build step

**Implied by documentation (target stack):**

- Next.js App Router + TypeScript + Tailwind + shadcn/ui
- Supabase (auth, mitra/user data, e-KYC, subscriptions) + Neon PostgreSQL (listings, rooms, bookings, media metadata) + Cloudflare R2 (media objects) — the **Tri-Storage** architecture
- `@supabase/supabase-js`, `@neondatabase/serverless`, `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`
- Drizzle ORM "where appropriate" (per master prompt); docs' sample code uses raw tagged-template SQL for Neon

**Design system tokens (from `kawanhuni_design_system.md`, verified identical to inline HTML config):**

- Colors: `#09245C` deep navy (60%), `#F1F6FC` soft blue white (30%), `#079FEA` bright cyan (10%), plus full semantic set (success `#006E2D`, warning `#904D00`, error `#BA1A1A`, info containers) and Material-style surface ramp
- Typography: Poppins (display/headline/title), Inter (body/label), tabular-nums for currency, full responsive scale (`display-lg` 44px → `display-lg-mobile` 28px, etc.)
- Shape: radius `sm 6px / DEFAULT 8px / md 12px / lg 16px / full`
- Spacing: 4/8 px rhythm, `page-margin 24px`, `page-margin-sm 16px`, `section 48px`
- Motion: 150 ms state changes, 200 ms surface enter, `prefers-reduced-motion` respected
- WCAG AA contrast rules (accent `#079FEA` never directly on white; mandated focus rings)

---

## 3. Screen Categories (full detail in SCREEN_INVENTORY.md)

578 screens classified into 20 module groups:

| Module group | Screens | Desktop / Mobile |
|---|---|---|
| Public Discovery & Landing | 30 | 17 / 13 |
| Auth, Onboarding & System States | 33 | 18 / 15 |
| Property Detail & Engagement | 16 | 8 / 8 |
| Seeker Account & Engagement | 42 | 20 / 22 |
| Booking, Payments & Promotions | 36 | 19 / 17 |
| KPR, Finance & Research Tools | 55 | 28 / 27 |
| Partner Core Operations | 102 | 54 / 48 |
| Agency & Team Management | 11 | 6 / 5 |
| Agent & Field Sales | 14 | 7 / 7 |
| Developer & Projects | 25 | 13 / 12 |
| External Partner Roles (bank/notary/KJPP/vendor) | 16 | 8 / 8 |
| Resident & Tenant Portal | 43 | 22 / 21 |
| Kost & Property Operations | 35 | 19 / 16 |
| Hotel PMS & Hospitality | 16 | 8 / 8 |
| Commercial, B2B & Facilities | 29 | 15 / 14 |
| Ecosystem, AI & Services Directory | 32 | 17 / 15 |
| Admin Central Panel | 27 | 13 / 14 |
| Super Admin & Platform Governance | 14 | 7 / 7 |
| Legal, KYC & Documents | 1 | 1 / 0 |
| Investor & Finance Ecosystem | 1 | 0 / 1 |
| **Total** | **578** | **290 / 288** |

Cross-screen navigation facts:

- 2,369 internal `<a href>` links across all screens; **100% are broken** against the current folder layout (see §10 Risk #2). 384/398 unique link targets can be re-mapped to existing directories by token similarity; 14 target names have only fuzzy equivalents (e.g. `beranda-kawanhuni-desktop` → `kawanhuni_platform_ekosistem_properti_sulawesi`, `halaman-login-kawanhuni` → `masuk`).
- Most-linked targets: home desktop (215×), login (129×), home mobile (98×) — these are the navigation anchors the app must route correctly.
- 49 screens contain `<form>` elements; 67 contain data tables — these are the primary functional surfaces.
- Feature-flag hooks present in 8 screens: `data-global-flag="allowPartnerRegistration"` (4) and `enableInAppPayments` (4).

---

## 4. User Roles

The documentation defines a **much larger role taxonomy** than the SQL migrations implement:

**A. Canonical enum from `arsitektur_database_api_kawanhuni.md` §J (14 roles):**

`seeker`, `active_tenant`, `owner_individual`, `agent_sales`, `agency_company`, `developer_management`, `subordinate_sales`, `kost_caretaker`, `curator`, `bank_kpr_analyst`, `vendor_technician`, `notary_appraisal`, `super_admin`, `admin`

Plus admin job-based RBAC: Super Admin, Verifikator Mitra, Analis Keuangan/Pembayaran, Editor Konten & SEO (`admin_roles` + `admin_assignments`).

**B. Roles appearing in handoff mapping tables but NOT in enum A:**

`agency_admin` (used interchangeably with `agency_company`), `vendor_partner`, `notary_ppat`, `kjpp_appraiser`, `external_advertiser`, `corporate_hr`, `family_guarantor`, `investor`, `homeowner`, `contractor`, `facility_manager`, `cluster_security`, `p3srs_admin`, `resident`, `bm` (building manager), `csr`, `student`, `buyer`, `affiliate_creator`, `villa_owner`, `co_host`, `owner_commercial`, and hotel roles (`hotel_front_desk`, `hotel_housekeeping`, `hotel_revenue`, `hotel_finance`, `hotel_sales`, `hotel_fnb`, `hotel_concierge`, `hotel_owner`), plus `guest`.

**C. What the Supabase migration actually implements (7 roles):**

`seeker`, `owner`, `agent`, `agency_admin`, `developer`, `staff`, `admin`

**D. Multi-role support:** `user_role_profiles (user_id, role_code, label, is_default)` + `POST /auth/switch-profile` re-issues a JWT with `active_role` and `partner_id` claims; transaction PINs in `user_security_pins`.

> ⚠️ **Decision required (see §10 Risk #3):** the implementation must unify A + B into one canonical role list. Recommendation: adopt enum A as the `users.role`/`user_role_profiles.role_code` values, map B's synonyms onto them (e.g. `notary_ppat` → `notary_appraisal`, `kjpp_appraiser` → `notary_appraisal` with a partner subtype, hotel/cluster roles as partner-type-scoped sub-roles), and add `guest` as the unauthenticated state only.

---

## 5. Desktop & Mobile Design Coverage

- **Desktop layouts** (290): top public header; dashboard shells use a deep-navy left sidebar (role switcher, menu groups, profile footer) or two-level admin shell (top tab bar + secondary sidebar); `max-w-7xl` content container, 12-col grids.
- **Mobile layouts** (288): bottom navigation with 5 items (Beranda / Simpan / Chat / Notifikasi / Profil), sticky search bars, sheet-style filters — a genuinely different information architecture, not a shrunken desktop.
- 28 directories named **without** `_mobile` suffix are actually mobile-sized (the `*_kawanhuni` batch at 390×884). Classification in SCREEN_INVENTORY.md uses measured screenshot width, not folder name.
- 54 screens (mostly the newest batches — 28-module expansion, in-app promo cluster, investor/escrow screens) have **no screenshot reference**; their `code.html` is the only visual source of truth.

---

## 6. Feature Modules (from architecture doc sections A–S + handoff §2–13)

1. **Core marketplace**: provinces/cities (6 Sulawesi provinces), properties, photos, unit/room types with explicit room dimensions (`property_rooms`: every room incl. bathroom/kitchen labeled e.g. `3x4 m`), kost types, search & filters, saved searches, favorites, listings reports.
2. **Bookings & transactions**: booking fee, digital receipts `INV-KH-YYYYMMDD-XXXX`, payment verification, recurring rent invoices, refunds tracking, escrow/rekber, split bills, deposits, installment plans (in-house developer), flash sales/auctions.
3. **Tri-storage media pipeline**: presigned R2 upload (public bucket for listing media, private for KTP/e-KYC), `media_assets_r2` metadata in Neon, KYC docs in Supabase, time-boxed private GET URLs for verifiers.
4. **Auth & security**: email/WhatsApp login, OTP (6-digit, 180 s validity, 60 s resend cooldown), sessions with device management, multi-role profiles, transaction PINs, PDP/UU PDP privacy center, fraud detection, audit logs.
5. **Partner operations (102 screens)**: listing CRUD + CSV bulk import, photo/room management, leads/CRM pipeline, surveys, bookings confirmation, contracts (SPR/rental agreements + template editor with `{{placeholders}}`), tenants directory, billing & arrears, promos/vouchers, dynamic pricing (manual > seasonal/weekend > base, then voucher with atomic quota), OTA iCal two-way sync (15-min polling, rotatable tokens), assets & maintenance, staff RBAC delegation, payouts (PIN-verified), reviews/reputation, followers broadcast, analytics funnel, SLA metrics.
6. **Agency/developer**: agent certification, co-broke 50:50 commission split, branch performance, siteplan & lot status (optimistic locking), construction milestones/termin, open house events, B2B/campus MoUs.
7. **Resident/tenant portal (43 screens)**: home summary, invoices, maintenance tickets, utility meters, gate QR & visitor logs, guest check-ins, RT/RW 1×24 h mandatory reports, parking & EV, packages, community forum/preloved, IPL cluster billing, facilities reservation, announcements, laundry/catering subscriptions, coliving, smart lock/IoT.
8. **Hotel PMS (16 screens)**: front desk/room rack, housekeeping & lost-found, channel manager OTA, dynamic pricing/yield, guest folio & night audit, POS, MICE/banquet, direct booking engine, concierge/shuttle, USALI owner dashboard.
9. **KPR/finance tools (55 screens)**: KPR simulation (FLPP subsidy, commercial, syariah, take-over/refinancing), eligibility scoring, bank comparison & applications, BPHTB/PPN/inheritance tax calculators, rent-vs-buy, ROI, renovation/moving estimates, move-in budget, kost feasibility, RAB build calculator, tax ledgers & e-Bupot documents, e-Meterai/e-sign.
10. **Ecosystem/AI/directory (32 screens)**: AI assistant (KawanAI), visual search, AI photo/copy polish, market price indices/AVM valuation, service directory (notary, movers, vendors, KJPP appraisers, KPKNL auctions), careers, emergency shelters, campus hubs, co-ownership, investment comparator, affiliate creators, app index.
11. **Admin (27 screens)**: user management, partner verification (incl. kost type + room dimension validation), listing moderation/queue, payment verification, packages & promos, SEO metadata, broadcasts, regions/zoning, API/webhook monitoring & health, banner curation, backup/restore, content analytics, legal documents.
12. **Super admin (14 screens)**: feature flags without coding (publish + audit), escalation tickets, payout audits, escrow dispute arbitration, fraud/anomaly panel, settlement reconciliation.

---

## 7. Database Architecture

**Tri-storage split (docs are consistent on this):**

| Store | Responsibility | Key tables |
|---|---|---|
| **Supabase** | Users, auth, partners, e-KYC, subscriptions, followers, SLA | `user_profiles`, `partners`, `kyc_verifications`, `partner_subscriptions`, `partner_followers`, `partner_response_sla` (+RLS policies provided) |
| **Neon (ap-southeast-1 pooler, TLS+channel_binding)** | Listings, rooms, bookings, media metadata, operational modules | `properties`, `property_rooms`, `media_assets_r2`, `instant_survey_slots`, `bookings`, `thematic_collections(+items)` (+ indexes, `updated_at` triggers) |
| **Cloudflare R2** | Media binaries | `kawanhuni-media` (public CDN), `kawanhuni-kyc-private` (no public access) |

Cross-database references are **logical UUID FKs** (`supabase_partner_id`, `supabase_user_id`, `supabase_uploader_id`) validated at the API layer — no physical cross-DB constraints possible.

**Scale of the documented schema:** the architecture doc defines **200+ tables** across sections A–S (foundational + 19 advanced modules + 35 modules + 30 modules + 20 modules + 18 modules + 16 hotel modules + 28 modules + 13 in-app promo modules + 2026 role expansion + seeker expansion + 15 partner-handoff modules + AI/inclusivity batch). Only **13 tables** have complete DDL (the two migration docs); the rest are name+column sketches inside markdown tables.

**Documented integrity/security requirements:** unique/composite indexes on `ical_blocked_dates (unit_id, external_uid)` and `(unit_id, start_date, end_date)`, idempotent funnel upserts `(property_id, stat_date)`, `developer_lots` optimistic locking, AES-256-GCM app-level encryption + last-4 masking for `partner_bank_accounts.account_number_enc`, NIK stored as SHA-256 hash only, `X-Transaction-Pin` header (6-digit PIN) on payouts/bank-account changes.

---

## 8. API Requirements

- Base path **`/api/v1`**, REST, domain-organized (`/auth`, `/users`, `/properties`, `/bookings`, `/payments`, `/partner/*`, `/admin/*`, `/tenant/*`, `/seeker/*`, `/bank/*`, `/vendor/*`, `/curator/*`, …).
- **~300 endpoints** are enumerated across the docs (see architecture doc tables). Core ones: login/OTP/password flows, session device management, property search/detail/favorites/reports, partner property/unit/photo CRUD + quota, leads/surveys, bookings confirm + recurring invoices, chats/threads, agreements + e-sign, sales-kit PDF, floor plans, calculators, service directory, maintenance tickets, neighborhood info, co-broke referrals, KPR pre-qualify, preferences, legal certificate checks, handovers, embed catalog widget.
- Media pipeline endpoints (from beginner guide): `POST /api/media/presign`, `POST /api/media/confirm`, `GET /api/admin/kyc/:id/ktp-url`, `GET/POST /api/listings` — with MIME allow-list (image/jpeg,png,webp,avif; video/mp4,webm,quicktime), size caps (10 MB images / 50 MB videos), 5-min presign TTL, 60-s private GET TTL.
- Response conventions implied: JSON, standardized error fields (`{ error: "..." }` in samples), pagination/filtering on lists, RBAC checks on every protected endpoint, transaction PIN headers, audit logging.

---

## 9. Third-Party Integrations

| Integration | Purpose | Status in docs |
|---|---|---|
| Supabase | Auth (JWT), user/partner/e-KYC/subscription data, RLS | Fully specified + live project URL & anon key present |
| Neon PostgreSQL | Operational/listing data | Fully specified + **live connection string with password present** |
| Cloudflare R2 | Media storage (2 buckets), presigned URLs | Fully specified; keys are placeholders |
| WhatsApp Gateway | OTP (6-digit, 180 s), notifications, WA billing | Referenced; no gateway provider/SDK chosen |
| Payment channels | QRIS, VA, escrow/settlement, webhooks (`/payments/webhook`) | Referenced; no gateway chosen (Midtrans/Xendit class) |
| e-Meterai / e-sign providers | Digital document stamping | Referenced only |
| OTA iCal (Airbnb, Booking.com, Traveloka) | Two-way calendar sync | Referenced |
| Dukcapil e-KYC | KTP verification | Referenced as status field only |
| Redis | Atomic promo quota locks | Mentioned once (§L note 4) |
| Google Fonts / Material Symbols | Typography & icons (already in designs) | Fully specified |
| Vercel | Deployment target | Stated in master prompt |

---

## 10. Potential Technical Risks (ranked)

1. **🔴 CRITICAL — Live credentials committed in the repository.** `arsitektur_database_api_kawanhuni.md` (×2 sections), `panduan_integrasi_handoff_developer.md`, `panduan_backend_api_tri_storage_pemula.md`, and `migrasi_sql_awal_neon_foto_upload.md` all contain a **real Neon connection string with password** (`postgresql://neondb_owner:npg_…@ep-little-firefly-…neon.tech/…`) and a **Supabase project URL + anon publishable key**. Even if the repo is currently private, these are burned secrets: they must be **rotated before any deployment**, and docs must be scrubbed. The audit documents below redact them.
2. **🔴 Broken internal navigation (archive restructure).** All 2,369 inter-screen links point to `../kebab-case-dir/PascalCase.html`, but the archive was re-flatened to `snake_case_dir/code.html`. The docs' handoff paths (`screens/<slug>/<Nama>.html`) also no longer exist. Mitigation: build a **canonical link map** (target → actual folder → app route) as part of Phase 1 routing; SCREEN_INVENTORY.md provides the actual-folder side.
3. **🔴 Role taxonomy divergence (7 vs 14 vs ~40 role names).** See §4. Must be unified before RBAC implementation; changing role enums after Phase 3 would be expensive.
4. **🟠 Scope risk: 578 screens / ~200 tables / ~300 endpoints.** This is a multi-year product. The phased plan must define an MVP core (public search + property detail + auth + partner listing management + bookings) and treat the long tail (hotel PMS, B2B, investor, IoT) as feature batches behind the super-admin feature-flag system (which conveniently is already designed — `feature_flags` + `data-global-flag` hooks exist in 8 screens).
5. **🟠 Schema gaps & inconsistencies.**
   - `kost_type`: Neon DDL allows `putra/putri/campur`; architecture doc requires `putra/putri/campur/keluarga/umum`. **Adopt the 5-value version** (handoff mandates 5 badges).
   - Subscription packages: architecture doc = Gratis Rp0 / Reguler Rp10.000 / Plus Rp25.000 / Goldplus Rp30.000 (quota-based, no commission); Supabase DDL = `gratis/pro_mitra/agensi_plus/developer_suite` with `max_active_listings`. Landing-page designs render Rp10.000/Rp25.000/Rp30.000. Must reconcile: plan codes from DDL + price points from doc/design.
   - `properties` in Neon DDL has `city TEXT`; architecture doc has `city_id` FK to `cities`. Recommend FK model (scalable, per doc §A) — landing designs filter by province.
   - Booking statuses differ (DDL: `pending_payment/confirmed/completed/cancelled/expired`; doc §E: + `paid_at`, payment_method, invoice_code `INV-KH-…`). Merge superset.
   - Handoff references `components/*.html` sticker sheets, `DESIGN.md`, `tailwind.config.js`, `docs/migrasi_sql_*.md` — none exist in this archive; the design tokens live only inside each `code.html` (verified identical across files, so extraction to a shared Tailwind config is safe).
6. **🟠 Tri-storage consistency.** Logical cross-DB FKs mean no DB-level cascades between Supabase↔Neon; every partner-scoped Neon write must validate `supabase_partner_id` in the API layer. Orphaned R2 objects after failed flows must be handled by cleanup jobs (doc requirement) — the presign→confirm two-step can leave orphans if `confirm` never fires; design a reconciliation sweep.
7. **🟡 Missing screenshots (54 screens).** QA acceptance for these screens must rely on `code.html` rendering; flag them in QA_REPORT.md.
8. **🟡 No starter app code.** Everything (auth, RBAC, DB layer, media pipeline) is greenfield; the two SQL migration docs are the only backend head start. The beginner guide's sample API code is production-reasonable and should seed Phase 2 patterns (it already implements presign/confirm/listings/KTP-url endpoints with correct auth checks).
9. **🟡 External services without credentials:** WhatsApp OTP gateway, payment gateway (QRIS/VA), e-Meterai, Dukcapil, Redis. Build behind provider-agnostic interfaces with env placeholders (per master prompt rule: implement structure, document setup, never invent credentials).
10. **🟡 Screenshot `masuk` folder contains a mobile-size design under a non-`_mobile` name** — inventory classification by measured width handles it, but developers must not trust folder suffixes.

---

## 11. Recommended Implementation Sequence

Phase plan consistent with the master prompt (0–9), with scope sized to the audit:

- **Phase 1 (Foundation):** Next.js 15 App Router + TS strict + Tailwind with tokens extracted verbatim from the design system; Poppins/Inter fonts; component library (badge/button/card/input/typography per design system); route shells for the 5 module groups; canonical link map (Stitch href → route); PWA manifest skeleton; ESLint/Prettier; env schema with Zod.
- **Phase 2 (Database & Backend):** Expand the two SQL migrations into versioned Drizzle migrations; unify role enum; resolve §10.5 inconsistencies (documented decisions); media presign/confirm endpoints; listings endpoints; error/pagination conventions; audit-log middleware.
- **Phase 3 (Auth & RBAC):** Supabase auth + `user_profiles` sync, OTP flow, sessions, multi-role profiles + switch-profile JWT, transaction PINs, route guards + server-side checks, RBAC matrix doc.
- **Phase 4 (Core):** Landing/search/detail (public), seeker account (favorites/saved searches), partner dashboards (owner/agency/developer), listing CRUD + rooms + photos (quota-aware) — ~120 highest-traffic screens of the inventory.
- **Phase 5 (Transactions):** Bookings, invoices, payment verification, receipts, chats, notifications, agreements.
- **Phase 6 (Ecosystem batches):** resident portal → kost ops → KPR tools → agency/agent → hotel PMS → B2B/commercial → admin/super-admin → long tail, each batch tracked in IMPLEMENTATION_PROGRESS.md.
- **Phase 7 (Mobile & PWA):** bottom-nav shell, mobile forms/tables, service worker, offline shells for staff/field-sales screens (mode offline sales is already designed).
- **Phase 8–9 (QA & Deploy):** Vitest/RTL/Playwright coverage of the RBAC matrix, booking/payment flows, uploads; Vercel deploy with rotated secrets.

**Definition of done per screen batch** follows the master prompt's 11-point checklist (visual fidelity vs Stitch reference, responsive, reusable components, live backend, DB integration, permissions, validation, error/loading states, tested flows).

---

## 12. Missing Information & Dependencies (questions for product owner)

1. **Secret rotation approval** — Neon password and Supabase keys must be rotated; who owns the dashboards? (Blocking for Phase 2/9, not for Phases 1–4 with local/staging supabase + branch DBs.)
2. **Canonical role list sign-off** (§4 recommendation: enum A + synonym mapping). Needed before Phase 3.
3. **MVP scope confirmation** — proposed Phase 4 core = public + seeker + partner listing/booking (~120 screens). Confirm or adjust.
4. **Payment gateway choice** (QRIS/VA/acquiring) — affects `payment_transactions`, webhooks, refunds, escrow.
5. **WhatsApp OTP gateway vendor** — affects `password_resets.channel` and notification dispatch.
6. **Locale plan** — designs are Indonesian; `preferred_language id|en` and a bilingual settings screen exist; is EN translation in scope for v1?
7. **Domain / SEO ownership** — `seo_metadata.route_pattern` requires the production domain.
8. **The 54 screenshot-less screens** — acceptable to treat `code.html` as sole acceptance reference?
9. **`image_7bfc7b.png` / `referensi_visual_*`** — confirm these are non-functional references, not assets to ship.

---

## 13. Phase 0 Conclusion

The repository is a **design-first, code-zero** project of unusual completeness: 578 production-grade Stitch screens, a coherent design system, a tri-storage backend blueprint, and an API surface covering ~300 endpoints — but zero application code, broken internal navigation, divergent role/schema enums, and **live credentials committed in documentation that must be rotated immediately**.

The recommended path is to treat this as a greenfield Next.js build with the design exports as the acceptance criteria, unifying the divergent enums in Phase 1–2, and delivering the platform in the phased batches above — with the already-designed super-admin feature-flag system as the mechanism for shipping the long tail of 578 screens progressively.

**Phase 0 deliverables produced:** this document, `SCREEN_INVENTORY.md` (578 screens, 20 groups), `PROJECT_ARCHITECTURE.md`, `IMPLEMENTATION_PROGRESS.md`.
