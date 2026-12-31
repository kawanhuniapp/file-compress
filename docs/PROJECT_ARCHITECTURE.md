# PROJECT_ARCHITECTURE.md — KawanHuni Target Architecture

> Phase 0 deliverable. Decisions here follow the master prompt's stack mandate and the
> repository's own documentation (`arsitektur_database_api_kawanhuni.md`,
> `panduan_integrasi_handoff_developer.md`, `panduan_backend_api_tri_storage_pemula.md`,
> both SQL migration docs) and resolve the inconsistencies found in PROJECT_AUDIT.md §10.5.
> Every resolution is marked **[DECISION]** with its rationale.

---

## 1. Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | Next.js (App Router) + React + TypeScript strict | Server Components by default; client components only for interactivity |
| Styling | Tailwind CSS (design tokens from `kawanhuni_design_system.md`, extracted verbatim into `tailwind.config.ts`) | No visual redesign; Stitch exports are the acceptance reference |
| UI primitives | shadcn/ui styled with KawanHuni tokens; Lucide icons + Material Symbols (both appear in designs) | Components re-skinned to match Stitch markup classes |
| Forms | React Hook Form + Zod (shared schema for client & API) | Same Zod schemas validate Route Handlers |
| State | Zustand for client state; TanStack Query optional for client fetch caching | Server Components own most data |
| Backend | Next.js Route Handlers under `/api/v1` | REST per architecture doc |
| DB access | Drizzle ORM (both Postgres stores) | Drizzle for typed schema/migrations; raw SQL allowed for performance-critical paths |
| Auth | Supabase Auth (JWT) + custom session table for device management | See §5 |
| File storage | Cloudflare R2 via `@aws-sdk/client-s3` + presigner | Public + private buckets |
| Testing | Vitest + React Testing Library + Playwright | RBAC matrix and money paths prioritized |
| Deploy | Vercel; PWA manifest + service worker | Secrets in Vercel env store |

**[DECISION] Icons:** designs use Material Symbols; the master prompt mandates Lucide. Use Lucide as the component-layer icon set (closest name mapping: `search`, `favorite`, `home`, `chat`, `notifications`, `person`) and keep Material Symbols via a webfont only where a design has no Lucide equivalent. Icon parity is checked per-screen in QA.

**[DECISION] Redis** (doc requirement for atomic promo quota) is deferred: Phase 5 uses `SELECT … FOR UPDATE` inside Postgres transactions for quota atomicity. A Redis/Upstash integration point is isolated behind `lib/promotions/lock.ts` so it can be swapped in without touching call sites.

---

## 2. Application Structure

```
app/
  (public)/            # landing, search, detail, tools, ecosystem pages, artikel, tentang-kami, bantuan
  (auth)/              # masuk, daftar, otp, reset password, pilih peran, pin, onboarding
  (seeker)/            # favorit, pencarian tersimpan, notifikasi, profil, transaksi, koleksi
  (resident)/          # portal penghuni: invoices, tiket, utilitas, komunitas, fasilitas
  (partner)/           # shell: dashboard per partner_type + shared modules (properties, rooms, photos,
                       #          leads, bookings, contracts, billing, promos, staff, analytics…)
  (agency)/ (developer)/ # partner-type-specific modules (co-broke, siteplan, termin, open house…)
  (agent)/              # agen dashboard, sertifikasi, sales kit, presentasi, offline mode
  (pms)/                # hotel front desk, housekeeping, folio, channel manager, POS…
  (b2b)/                # korporat, industri, tender, pengadaan
  (admin)/              # admin central panel (verifikasi, moderasi, pembayaran, SEO, broadcast…)
  (super-admin)/        # feature flags, eskalasi, audit pencairan, fraud, settlement
  api/v1/               # REST API (see §6)
  manifest.webmanifest, sw.js
components/
  ui/            # shadcn primitives re-skinned (button, card, input, badge, table, dialog…)
  shared/        # logo, price display (tabular-nums), kos type badge, room dims, status chips
  navigation/    # public header, partner sidebar, admin top-tabs, mobile bottom-nav
  dashboard/     # stat cards, chart panels, empty states
  property/     # cards, gallery, filter panels, dimension table, neighborhood
  booking/ payment/ forms/ charts/ tables/
features/       # domain modules mirroring the inventory's 20 groups (auth, properties, bookings…)
lib/
  auth/          # session helpers, RBAC guards, PIN verification, switch-profile
  db/            # drizzle instances: supabaseSchema / neonSchema
  supabase/ neon/ r2/
  api/           # response envelope, pagination, error mapping, rate limiting, audit
  permissions/    # RBAC matrix (source of truth for RBAC_PERMISSION_MATRIX.md)
  validations/   # Zod schemas per domain
  utils/
drizzle/         # migrations (two dialect folders: supabase/, neon/)
types/ hooks/ config/ tests/ public/
```

**[DECISION] One route tree serves both platforms.** The 578 screens are 290 desktop + 288 mobile variants of ~290 logical screens; each logical screen is one route with responsive breakpoints at the same path (mobile bottom-nav renders `< md`). The Stitch mobile variant is the mobile acceptance reference for that route, not a separate route. `/m/`-style parallel trees are rejected to avoid duplicated business logic.

**Canonical link map:** `config/stitch-links.ts` maps the exports' broken `../slug/Name.html` hrefs to app routes (built from SCREEN_INVENTORY.md) so every nav in the designs resolves.

---

## 3. Tri-Storage Architecture

```
┌────────────── Client (PWA / desktop) ──────────────┐
│  Supabase JS SDK (auth only, anon key is public)  │
└───────┬────────────────────────────┬───────────────┘
        │ Bearer JWT                │ direct PUT/GET (presigned, 5 min)
        ▼                            ▼
┌── Next.js Route Handlers /api/v1 ─┐   ┌── Cloudflare R2 ──────────────┐
│  - RBAC check (every endpoint)   │   │ kawanhuni-media      (public) │
│  - Zod validation                 │   │ kawanhuni-kyc-private (priv.) │
│  - audit log                      │   └───────────────────────────────┘
└───┬──────────────────────┬────────┘
    ▼                      ▼
┌─ Supabase ───────────┐  ┌─ Neon PostgreSQL ──────────────────┐
│ users/auth, partners │  │ properties, property_rooms,        │
│ kyc_verifications,   │  │ media_assets_r2, bookings, invoices │
│ subscriptions,       │  │ + all operational module tables     │
│ followers, SLA       │  │ (drizzle/neon migrations)           │
└──────────────────────┘  └────────────────────────────────────┘
   Cross-store references = logical UUIDs enforced in the API layer.
```

**Ownership rules (unchanged from docs):**
- Supabase: `user_profiles`, `partners`, `kyc_verifications`, `partner_subscriptions`, `partner_followers`, `partner_response_sla` (+ admin roles/assignments, sessions, security pins, notification prefs — Supabase-side per §J/§M).
- Neon: everything operational — properties, rooms, media metadata, bookings, invoices, chats, agreements, KPR flows, CRM, OTA/iCal, analytics funnel, thematic collections, feature flags read-models… (per §R the listing/conversion cluster lives in Neon).
- R2: binaries only, referenced by `r2_bucket` + `r2_object_key` (+ `cdn_url` for public).

**[DECISION] Orphan media control:** `POST /media/confirm` runs inside the same request as business writes where possible; a scheduled job scans R2 listing prefixes vs `media_assets_r2` and quarantines objects older than 48 h with no metadata row (doc requirement "uploaded media is not orphaned").

---

## 4. Database Schema Strategy

- **Two Drizzle projects/dialects:** `drizzle/supabase/*` and `drizzle/neon/*`, each versioned (`0001_init…`). Never auto-drop; migrations are additive and reviewed (doc rule).
- **Baseline = the two migration docs**, extended by the architecture doc's table sketches, which become typed migrations feature-batch by feature-batch.
- **[DECISION] Role enum (resolves audit risk #3):** canonical `user_role_code` =
  `guest* · seeker · active_tenant · owner_individual · agent_sales · agency_company · developer_management · subordinate_sales · kost_caretaker · curator · bank_kpr_analyst · vendor_technician · notary_appraisal · super_admin · admin`
  (*guest = unauthenticated, not stored). Synonyms from handoff tables map onto these (`agency_admin`→`agency_company`, `notary_ppat`/`kjpp_appraiser`→`notary_appraisal` + partner `partner_type` subtype; hotel/cluster/`bm` roles = `partner_type` + `partner_staff_members.role_label`, not new top-level roles). Multi-role lives in `user_role_profiles` with `is_default` and JWT `active_role` claims — as designed in §J.
- **[DECISION] `kost_type`** adopts the 5-value enum `putra|putri|campur|keluarga|umum` (handoff + landing badges require all five; Neon DDL's 3-value version is superseded).
- **[DECISION] Geography:** `provinces` + `cities` FK model (architecture doc §A); `properties.city_id` FK replaces DDL's `city TEXT`; keep `province` denormalized for search display.
- **[DECISION] Subscriptions:** DDL plan codes (`gratis|pro_mitra|agensi_plus|developer_suite`) + documented IDR price points (Rp0 / Rp10.000 / Rp25.000 / Rp30.000) and quotas (`max_properties`, promo slots) — one `subscription_packages` seed reconciles both.
- **[DECISION] Bookings** take the union of DDL statuses and §E fields: `invoice_code INV-KH-YYYYMMDD-XXXX` (unique), `payment_method`, `paid_at`, statuses `pending_payment|confirmed|completed|cancelled|expired`.
- Sensitive columns per docs: `nik_hash` (SHA-256, never plain NIK), `account_number_enc` (AES-256-GCM app-level + masked API responses).

---

## 5. Authentication, Sessions & RBAC

1. Supabase Auth issues the JWT (email or WhatsApp-OTP login; OTP: 6 digits, 180 s validity, 60 s resend cooldown per handoff).
2. API layer resolves user → `user_profiles` (Supabase) → active role claim; every protected endpoint calls `requireAuth` + `requireRole('owner_individual', 'agency_company')` style guards — never trust the client route.
3. Session management table (device name, IP, location label, `expires_at`, `revoked_at`) powers `GET/DELETE /auth/sessions/:id`.
4. `POST /auth/switch-profile` re-issues JWT with `active_role` + `partner_id` (doc §J).
5. Sensitive endpoints (payouts, bank-account changes) additionally require `X-Transaction-Pin` (6-digit, hashed, lockout after failed attempts).
6. Admin job-based RBAC: `admin_roles.permissions_json` + `admin_assignments` (Super Admin, Verifikator Mitra, Analis Keuangan, Editor Konten & SEO) enforced server-side; mirrored in `lib/permissions/matrix.ts` → `RBAC_PERMISSION_MATRIX.md`.
7. RLS stays enabled on Supabase tables (self-select/update policies from the migration doc) as defense-in-depth; service-role key never leaves the server.

---

## 6. API Conventions (`/api/v1`)

- Envelope: `{ data }` on success; `{ error: { code, message, details? } }` on failure; HTTP status accurately reflects the outcome.
- Pagination: `?page=&per_page=` (default 24 properties, matching designs) returning `{ data, meta: { page, per_page, total } }`.
- Filtering/sorting per the handoff: `?provinsi=sulsel|…&kategori=kost|rumah|perumahan|ruko|villa|tanah&kost_type=…&harga_min=&harga_max=&accessible=true&step_free=true&sort=`.
- Validation: shared Zod schemas (client forms ↔ API).
- Rate limiting: IP + user-keyed (login/OTP/report endpoints strictest); implemented in `lib/api/rate-limit.ts` (Upstash-ready interface, in-memory fallback in dev).
- Audit: every mutating call appends `activity_logs` (actor, role, action, target, IP, metadata JSON).
- Money: integer IDR (BIGINT), formatted `Rp 1.500.000/bulan` client-side with `tabular-nums`.
- Idempotency: booking/payment creation accepts `Idempotency-Key`; DB transactions for booking + invoice + quota; never mark paid without verified confirmation (doc rule).

---

## 7. Media Pipeline (unchanged from docs, formalized)

1. `POST /api/v1/media/presign` — auth check; allow-list MIME (jpeg/png/webp/avif, mp4/webm/quicktime); caps 10 MB image / 50 MB video; `asset_scope` decides bucket (KYC → private, `kyc/{user_id}/…`; listing → `listings/{property_id}/…`; avatar → `users/{user_id}/…`); returns 5-min presigned PUT + object key (+ `cdn_url` for public).
2. Client PUTs directly to R2.
3. `POST /api/v1/media/confirm` — KYC scope → Supabase `kyc_verifications` (requires `nik_sha256`); otherwise → Neon `media_assets_r2` (with `property_id`, `room_id`, `is_primary`, `sort_order`).
4. Private reads: `GET /api/v1/admin/kyc/:id/ktp-url` verifies admin role then issues a 60-s presigned GET. No private URL is ever stored in a public response.
5. Moderation status + unique primary-cover partial index per the Neon DDL.

---

## 8. Frontend Implementation Strategy

- **Design-token parity:** `tailwind.config.ts` copies the design system YAML 1:1 (colors, radius, spacing, fontFamily, fontSize incl. `-mobile` variants, transitions). A `DesignTokens` unit test asserts equality with the YAML to prevent drift.
- **Component-first screens:** every recurring Stitch pattern (`data-component-*` annotations) maps to a component: `Button(primary|icon|with-icon)`, `Card(elevated|action|interactive)`, `Badge(numeric|dot|status)`, `InputField(text|icon)`, plus KawanHuni-specific: `PropertyCard` (4:3 image, kos-type badge, room-dims line `KT 3x4 m • KM 1.5x2 m`), `PriceText`, `StatCard`, `StatusChip`, `PartnerSidebar`, `AdminTopTabs`, `MobileBottomNav`, `SearchHero`.
- **Screen batches:** implemented feature-batch by feature-batch from SCREEN_INVENTORY.md; each screen's PR references its design folder + screenshot as acceptance reference.
- **Responsive rule:** mobile layouts follow the mobile Stitch variant (bottom nav, sheet filters, no horizontal overflow at 390 px); desktop follows the desktop variant. `page-margin-sm` 16 px / `page-margin` 24 px.
- **Accessibility:** WCAG AA rules from the handoff (no accent-on-white text, focus rings on all inputs, sentence case, bilingual-ready labels).
- **PWA:** manifest + service worker; offline shell for field-sales/offline-mode screens (already designed) via IndexedDB queue syncing to `POST /sync/offline-batch` (architecture doc).
- **i18n:** Indonesian default; `preferred_language id|en` persisted via `PATCH /users/me/preferences`; translations layered after core batches.

---

## 9. Environments & Configuration

`.env` (server) — all placeholders until rotated credentials are provided (audit risk #1):

```env
# Supabase (auth + mitra data)
NEXT_PUBLIC_SUPABASE_URL=          # public
NEXT_PUBLIC_SUPABASE_ANON_KEY=     # public
SUPABASE_SERVICE_ROLE_KEY=         # server only — ROTATE current committed keys
SUPABASE_DATABASE_URL=             # Postgres connection for Drizzle (supabase dialect)

# Neon (operational data)
NEON_DATABASE_URL=                 # ROTATE the committed credential before any use

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_PUBLIC=kawanhuni-media
R2_BUCKET_PRIVATE=kawanhuni-kyc-private
R2_PUBLIC_CDN_URL=

# App
NEXT_PUBLIC_APP_URL=
WA_OTP_GATEWAY_URL=  WA_OTP_GATEWAY_KEY=     # vendor TBD
PAYMENT_GATEWAY_KEY=  PAYMENT_GATEWAY_WEBHOOK_SECRET=   # vendor TBD
```

Environments: `dev` (local + branch DBs), `staging` (Supabase staging project + Neon branch), `prod` (Vercel). Neon uses pooled connections (`-pooler`, `sslmode=require&channel_binding=require`, ap-southeast-1).

---

## 10. Testing & QA Strategy

- **Unit (Vitest):** Zod schemas, pricing precedence engine (manual > seasonal/weekend > base, then voucher), invoice code generation, RBAC guards, formatters.
- **Component (RTL):** design-token parity, PropertyCard, filters, forms, tables.
- **E2E (Playwright):** guest search → detail → lead; register → OTP → role select; partner property CRUD + photo upload (R2 stubbed in CI, real in staging); booking → payment verification → receipt; RBAC negative tests (seeker cannot reach partner endpoints); mobile viewport (390 px) for every shipped screen batch.
- **Visual regression:** per-screen comparison against `screen.png` references (Playwright screenshots; 54 screens without references compare against rendered `code.html` only — flagged in QA_REPORT.md).
- Money paths and RBAC matrix are release blockers; everything else tracked in QA_REPORT.md.

---

## 11. Security Checklist (implementation gates)

- [ ] Rotate Neon password + Supabase keys; scrub docs (Phase 1, before any deploy)
- [ ] Secrets only via env; `.env*` gitignored; secret scanning in CI
- [ ] Server-side authz on 100% of protected endpoints (RBAC matrix as test)
- [ ] RLS enabled on Supabase public.* tables (policies from migration doc)
- [ ] Zod validation on all inputs; parameterized SQL only (Drizzle)
- [ ] Rate limiting on auth/OTP/report endpoints; OTP 180 s/60 s rules
- [ ] CSRF: SameSite=Lax/Strict + `Origin` checks on mutating requests; secure, HttpOnly cookies for web session refresh
- [ ] File-type/size allow-lists; private bucket never public; 60-s signed GETs; KYC image access audited
- [ ] AES-256-GCM + masking for bank accounts; SHA-256 NIK; UU PDP data request flow (`pdp_requests`)
- [ ] Audit logs on all mutations; fraud alert hooks (`fraud_anomaly_alerts`)
- [ ] Error responses never leak stack traces or internal IDs beyond need
