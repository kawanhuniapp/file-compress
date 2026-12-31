# DESIGN_IMPLEMENTATION.md — KawanHuni

> How the Stitch design references map to the implemented app
> (`kawanhuni-app/`). Acceptance rule: each screen is checked against its
> `screen.png`/`code.html` reference from the design export.

## 1. Design tokens (implemented 1:1)

`kawanhuni-app/tailwind.config.ts` copies `kawanhuni_design_system.md` exactly:

- **Colors:** `#09245C` deep navy (60%), `#F1F6FC` soft blue white (30%),
  `#079FEA` bright cyan (10%) + full semantic set (success/warning/error) and
  Material-style surface ramp (`light-*`) — identical key names to the Stitch
  Tailwind config, so design markup classes translate directly.
- **Typography:** Poppins (display/headline/title) + Inter (body/label) via
  `next/font` with CSS variables; all 15 fontSize tokens incl. `-mobile`
  variants (`display-lg` 44px → `display-lg-mobile` 28px).
- **Shape:** `rounded` sm 6 / DEFAULT 8 / md 12 / lg 16 / full.
- **Spacing:** 4-8px rhythm, `gutter-*`, `page-margin(-sm)`, `section`.
- **Motion:** 150ms state changes / 200ms surface enter; `prefers-reduced-motion` honored in `globals.css`.
- **WCAG rules** from handoff §1: accent never directly on white text; all inputs use `focus-visible:ring-2 ring-light-primary`.

## 2. Screen implementations (current batch)

| Design folder (source of truth) | App route | Fidelity notes |
|---|---|---|
| `kawanhuni_platform_ekosistem_properti_sulawesi/` (+ mobile) | `/` | Header, hero search bar, quick-access links, trust pillars, Properti Pilihan grid, 6-province grid, kategori, ekosistem layanan groups, paket mitra (Rp0/10rb/25rb/30rb), FAQ accordion, navy footer. Featured cards render from DB. |
| `pencarian_properti_mobile/` (+ `cari_properti_di_sulawesi/`) | `/cari-properti` | Sticky search, filter panel (provinsi/kategori/tujuan), result count, empty state with reset, 3-col card grid, mobile filter toggle. |
| `detail_properti_kost_putri_harmoni_palu_selatan_kawanhuni/` | `/detail-properti/[slug]` | Breadcrumb, badge row (Kost Putri · Siap Survei), gallery + thumbnails, interactive unit-type tabs (Tipe Standar Kipas / Eksklusif AC) with availability badges, room-dimension table (KT 3x4 m • KM 1.5x2 m …), facilities chips, spec grid, sticky sidebar: price + deposit, partner card (Ibu Rahmawati / PT Celebes Karya Hunian / Agen Properti Sulut), survey slots, WhatsApp CTA + booking-fee CTA. |
| `masuk/` (+ mobile) | `/masuk` | Logo header, tab switch Email/WhatsApp, password field, OTP note (180 s), honest 501 state until Supabase configured. |
| `dashboard_pemilik_properti/` | `/mitra/dashboard` | Deep-navy sidebar (nav + partner footer), stats cards, property table with status chips + quality score. Clearly labeled demo mode until Phase 3 auth. |
| `status_halaman_error/` | `app/not-found.tsx` | 404 with navy display numeral, home + search CTAs. |

## 3. Component library (reusable, mapped to Stitch annotations)

| Component | Stitch `data-component-*` origin | Used by |
|---|---|---|
| `components/ui.tsx` → `Chip`, `ButtonPrimary`, `SectionHeading` | badge / button-primary / typography | all pages |
| `components/property-card.tsx` | card-interactive (4:3 image, badges, price, dims) | landing, search |
| `components/public-header.tsx` | landing header (sticky, active tab accent underline) | public pages |
| `components/footer.tsx` | landing footer (navy, ecosystem links, WA contact) | public pages |
| `components/gallery.tsx` | detail gallery (main + thumbnail strip) | detail |
| `components/unit-tabs.tsx` | detail unit tabs + availability badge | detail |
| `components/search-results.tsx` | search filter panel + result grid | search |
| `components/login-form.tsx` | masuk form (tabs, fields, states) | masuk |

## 4. Content fidelity notes

- All listing copy (titles, addresses, prices, unit specs, room dimensions,
  descriptions, partner identities) is the **design's own canonical data**
  (the embedded `PROPERTIES` object in the detail design + search-design
  cards), stored in the database — not invented.
- Currency format `Rp 1.250.000/bulan` with `tabular-nums` per design system
  voice & content rules.
- Indonesian sentence-case UI copy; WhatsApp CTAs use the official help number
  0851-5053-1024 (`wa.me/6285150531024`) per handoff §3.2.

## 5. Icon mapping (Lucide ↔ Material Symbols)

| Design (Material Symbols) | App (Lucide) |
|---|---|
| `search` | `Search` |
| `location_on` | `MapPin` |
| `favorite`/`favorite_border` | `Heart` (Phase 3 interactions) |
| `verified` | `Verified` / `BadgeCheck` |
| `bolt` (siap survei) | `Zap` |
| `event_available` | `CalendarCheck` |
| `home_work`, `building` | `Building2`, `Home` |
| `chevron_right` | `ChevronRight` |
| `settings`, `dashboard` | `Settings`, `LayoutDashboard` |

## 6. Verification performed

- `npx next build` — clean typecheck, 8 SSG detail paths, all pages static.
- Local `next start`: all routes 200; content grep-verified (unit names, room
  dims, partner names, prices present in rendered HTML).
- Live preview: same checks over HTTPS; `/api/health` OK.
- Visual: rendered pages compared against the Stitch screenshots during
  development (header/hero/sidebar/table structure match); full pixel-level
  visual regression is scheduled for Phase 8 (Playwright).
