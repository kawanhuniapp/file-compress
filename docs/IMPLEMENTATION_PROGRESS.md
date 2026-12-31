# IMPLEMENTATION_PROGRESS.md — KawanHuni

> Phase status record. Update after every completed development batch.
> Screen counts reference SCREEN_INVENTORY.md (578 screens / 20 module groups).

**Last updated:** 2027-01-01 · **Current phase:** Phase 1 complete + Phase 2/3/4/5 first slices live · app deployed

**Live preview:** https://kawanhuni-g59q.zai-ai.site (ZCode Sites, no server secrets — live DB data + public auth baked at build)

---

## Phase Overview

| Phase | Scope | Status | Notes |
|---|---|---|---|
| 0 — Repository Audit | 578 screens inventoried, risks identified | ✅ Complete | PROJECT_AUDIT.md; **Neon password rotated by owner 2027-01-01** (new credential not yet supplied for live-DB builds — running on bundled-seed until then) |
| 1 — Foundation | Next.js + tokens + components + route shells | ✅ Complete | `kawanhuni-app/` — tokens 1:1, fonts, primitives, PWA manifest, typecheck clean |
| 2 — Database & Backend | Neon live + seed + API v1 | 🟡 First slice | Live Neon seeded (8 listings); API v1 properties/detail/favorites/health live; R2 presign ships as validating 501 stub |
| 3 — Auth & RBAC | Supabase auth, OTP, sessions, PINs | 🟡 First slice | **Email signup + login REAL** (browser SDK, publishable key); profile endpoint live; OTP WhatsApp honestly 501; RBAC/multi-role pending |
| 4 — Core App | Public + seeker + partner dashboards | 🟡 Expanded | Landing, search (+filter kost/harga, mobile bottom nav), detail (SSG ×8), login+register, akun hub, favorit (local-first + server sync), pencarian tersimpan, tentang-kami, pusat-bantuan, kebijakan-privasi, kalkulator-kpr, cek-status, partner dashboard shell live |
| 5 — Transactions | Bookings, invoices, payments, chats | ⬜ Not started | CTA flows point to WhatsApp (documented interim behavior) |
| 6 — Ecosystem Batches | ~452 remaining screens | ⬜ Not started | Batched by module group; behind feature flags |
| 7 — Mobile & PWA | Responsive + manifest + SW | ✅ Core | Responsive layouts + manifest + **service worker (offline shell)** + sitemap + robots live |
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

### Phase 3 slice — Auth (2027-01-01)
- ✅ **Email signup + login REAL** via Supabase browser SDK (`@supabase/supabase-js`): `/daftar` (register + "check your inbox" state when confirmation required), `/masuk` (error mapping: wrong password / email not confirmed / rate limit)
- ✅ `lib/supabase/` — client (browser), server (Bearer token verification with publishable key), public-config (URL + publishable key fallback; public-by-design, service-role key NEVER in code)
- ✅ Session-aware header (Masuk/Daftar ↔ email chip), `/akun` hub (session, logout, favorites + saved searches), account route `GET /api/v1/auth/profile`
- ✅ Verified against the live Supabase project: signup creates account + sends confirmation email; pre-confirmation login returns `email_not_confirmed` (mapped honestly)
- ✅ WhatsApp OTP: tab explains gateway requirement; `POST /api/v1/otp/request` validating 501 stub (6-digit / 180 s / 60 s cooldown contract documented)

### Phase 4 slice — Seeker features + content pages (2027-01-01)
- ✅ **Favorit** — heart toggle on property cards + detail sidebar; local-first (localStorage, always works) with server sync to `seeker_favorites` (Neon) when signed in + DB configured; honest status chips ("tersimpan di perangkat ini" / "tersinkron ke akun"); `/akun/favorit` gallery; API: `GET/POST /api/v1/favorites`, `DELETE /api/v1/favorites/[propertyId]` (Bearer-verified, UUID-validated, 501/503 honest states)
- ✅ **Pencarian tersimpan** — save/apply/remove current search on `/cari-properti` (device-local, labeled); listed on `/akun`
- ✅ Migration `drizzle/neon/0003_seeker_favorites.sql` (additive; applied on the live DB)
- ✅ `GET /api/v1/properties?ids=` (favorites lookup)
- ✅ Halaman konten dari desain: `/tentang-kami` (kontak resmi + kredibilitas + bank rekanan), `/pusat-bantuan` (FAQ desain + landing), `/kebijakan-privasi` (UU PDP)
- ✅ Stubs terstruktur: `POST /api/v1/media/presign` (R2; validasi MIME/ukuran lalu 501 + instruksi), `/api/v1/partner/properties` (validasi bentuk lalu 501)
- ✅ `/api/health` melaporkan `authConfigured` + `mediaConfigured`

### Phase 7 core — PWA (2027-01-01)
- ✅ Service worker `public/sw.js`: precache offline shell, network-first untuk halaman, cache-first untuk aset statis, `/api/*` & cross-origin selalu network; fallback `/offline`
- ✅ `app/offline/page.tsx`, `app/sitemap.ts` (rute statis + semua slug listing), `app/robots.ts`

### Quality fixes (2027-01-01)
- ✅ Typo `setWhatsatsapp` → gone (login form rewritten)
- ✅ Fixed wrong "Daftar sebagai Pencari" link (pointed to /mitra/dashboard → now /daftar)
- ✅ Footer: added Perusahaan column + email contact; nav "Tentang Kami"/"Bantuan" now real routes (were page anchors)

### Audit kedua + perbaikan (2027-01-01, batch "sempurna")
Audit menyeluruh (crawl semua tautan internal 23/23 OK, uji runtime browser sungguhana, cek aset PWA) menemukan & memperbaiki:
- 🐛 **React #418 hydration mismatch** — `new Date().getFullYear()` di Footer merender tahun build-time (TZ server) vs tahun lokal pengunjung; hanya meledak di halaman client (`/akun`, `/akun/favorit`) karena Footer server-component tidak dieksekusi ulang browser. Fix: `suppressHydrationWarning` pada tahun.
- 🐛 **Manifest PWA salah ukuran** — mendeklarasikan 512×512 tapi logo asli 399×399. Fix: ikon 192/512 + maskable di-generate deterministik dari arsip desain (`scripts/extract-logo.sh` kini juga membuat `public/icons/`), apple-touch-icon di metadata.
- 🐛 **CTA "Daftar Menjadi Mitra"** menunjuk dashboard demo → label jujur "Lihat Dashboard Mitra (Demo)" + tombol asli "Daftar Mitra via WhatsApp".
- ✨ **Mobile bottom navigation** (desain mobile variant): Beranda/Cari/Favorit/Akun, active state, safe-area, tanpa overflow di 390px — sebelumnya di mobile hanya logo header (nav desktop hidden).
- ✨ **Filter pencarian lengkap**: jenis kost (putra/putri/campur, muncul saat kategori=kost) + rentang harga preset; tersimpan dalam pencarian tersimpan (query v2, kompatibel dengan entri lama).
- ✨ **`/kalkulator-kpr`** — Cicilan KPR (anuitas: harga/DP/tenor/bunga) + Pajak & Biaya Akad (BPHTB 5%×(Harga−NPOPTKP) per kota, AJB 1%, BBN Rp1,5jt, akad KPR Rp4,5jt, PPh final 2,5%) persis parameter desain kalkulator_pajak_properti_biaya_akad; disclaim estimasi.
- ✨ **`/cek-status`** + `GET /api/v1/bookings/status?code=INV-KH-YYYYMMDD-XXXX` — lookup nyata ke tabel bookings Neon (migrasi aditif 0004: kolom `invoice_code` unik); 404 jujur untuk kode tak dikenal.
- SW cache version → v4 (invalidasi shell lama).

### Verification performed this batch (audit kedua)
- Full-site link crawl 23/23 → 200; semua rute & aset baru 200 (37 halaman statis)
- Browser test: React #418 HILANG di /akun & /akun/favorit; login error-mapping (akun belum konfirmasi & sandi salah) vs Supabase live; toggle favorit → localStorage → /akun/favorit; simpan pencarian + terapkan; tab WhatsApp jujur (disabled + note); kalkulator anuitas (Rp 4.546.388/bln untuk 400jt/15th/11% — cocok hitung manual) + tab pajak; cek-status 422/404 jujur; bottom nav mobile 390px tanpa overflow horizontal
- Migrasi 0004 applied on live Neon (kolom invoice_code + 2 indeks unik parsial)

### Audit ketiga + perbaikan (2027-01-01, pasca-rotasi Neon)
Audit menyeluruh setelah pemilik merotasi password Neon (kredensial lama terverifikasi mati — app jatuh ke bundled-seed sesuai desain). Ditemukan & diperbaiki:
- 🐛 **Overflow horizontal di halaman detail (mobile 390px)** — grid item `min-width: auto` membuat tabel ukuran ruangan (min-w-[420px] + padding) mendesakan kolom hingga ~470px > viewport. Fix: `min-w-0` pada kolom utama — tabel kini scroll di dalam wrapper-nya; seluruh 8 halaman detail terverifikasi tanpa overflow, layout desktop 8/4 tetap benar.
- 🐛 **API 500 saat Neon tak terhubung** — favorites & bookings/status menjawab INTERNAL_ERROR saat kredensial basi/jaringan mati; kini didegradasi jujur ke **503 DB_UNREACHABLE** dengan pesan ramah (konsisten dengan kontrak "storage unavailable"; favorit tetap device-local).
- ✨ Detail pages kini memiliki meta description (155 karakter pertama deskripsi properti) — sebelumnya hanya title.
- Terverifikasi BUKAN bug (artefak metode uji): reaktivitas kalkulator (event sintetik tidak memicu onChange React; input Playwright asli bekerja — bunga 5% → Rp 3.163.175 ✓) dan thumbnail galeri (salah selector).
- Sweep 16 rute (termasuk 404): nol page/console error; edge-case kalkulator (bunga 0% → Rp 2.222.222 persis; DP 100% → Rp 0; input kosong → Rp 0 tanpa NaN); filter kost putri → 1 properti; label pencarian tersimpan v2 "kost · kost putri"; SW aktif + manifest tervalidasi.

### Audit keempat + portal mitra lengkap (2027-01-01, batch 4)
Menu sidebar portal mitra yang tadinya mati (semuanya href ke /mitra/dashboard) kini jadi 6 halaman penuh dengan desain UI/UX 1:1 dari arsip (shell sidebar navy `dashboard_pemilik_properti`, kartu kuota `paket_mitra_kawanhuni`):
- ✨ **`app/mitra/layout.tsx`** — shell bersama: sidebar navy sticky (logo, nav, chip mitra), header sticky + nav pill horizontal mobile, banner demo jujur (data Ibu Rahmawati, Kota Palu — labeled, bukan fake auth), footer.
- ✨ **`components/mitra-nav.tsx`** — 6 item nav (Dashboard, Properti Saya, Manajemen Foto, Prospek & Survei, Langganan & Paket, Profil Mitra) dengan usePathname active-state, variant sidebar/mobile, Keluar → /akun.
- ✨ **`/mitra/properti`** — kartu kuota progress (2/3 Reguler) + daftar properti nyata (unit kosong per tipe, link halaman publik/foto/slot) + kartu "Tambah Properti" jujur (onboarding WhatsApp, CRUD mandiri menyusul).
- ✨ **`/mitra/foto`** — pemilih properti via `?slug=` (dynamic route), grid foto nyata dari media_assets dengan chip "Sampul Utama" pada is_primary, kuota foto per properti, zona unggah jujur (R2 belum dikonfigurasi).
- ✨ **`/mitra/prospek`** — kartu slot survei instan NYATA dari instant_survey_slots (3 slot: 31 Des 2026 ×2, 1 Jan 2027) + state kosong jujur untuk chat prospek (belum aktif sampai fase 3).
- ✨ **`/mitra/langganan`** — 4 paket kanonik (Gratis 1/5, Reguler 3/10, Plus 10/15, Goldplus 25/20) + kartu "Paket Anda" + aturan transparan; **statistik palsu "Prospek 12" dihapus** — semua angka dihitung dari data.
- ✨ **`/mitra/profil`** — kartu identitas mitra + badge terverifikasi + daftar properti dikelola + keamanan/privasi.
- 🐛 **Kuota paket di landing salah** — "3/10/30/tanpa batas" → kanonik **1/3/10/25 properti + 5/10/15/20 foto** (konsisten dengan portal & desain paket_mitra_kawanhuni).
- ✨ **Pintasan portal mitra dari /akun** — kartu "Anda Pemilik Properti?" → /mitra/dashboard (sebelumnya tidak ada jalur dari portal user).
- Helper `getPartnerProperties(partnerId)` di lib/data/listings.ts (filter partner_id, sort quality_score).

Verifikasi batch 4: build clean (20 rute + 6 mitra); sweep console 23 halaman = nol error; crawl link seluruh situs = semua 200; viewport 390px = nol overflow; interaksi nyata (klik selector foto → ?slug= + kuota berubah, klik sidebar → active state, klik kartu stat → navigasi); data nyata diverifikasi di DOM (2/3, 7 kamar, 3 slot, Rp 2.600.000); API degradation utuh (401/422/503); sitemap/robots tidak mengindeks portal mitra.

### Deployment (2026-12-31 → updated 2027-01-01)
- ✅ Stage: standalone build, no secrets (verified — public auth values only)
- ✅ Live: https://kawanhuni-g59q.zai-ai.site — cloud health check passed; external verification: all routes 200, API OK, content grep-verified

### Verification performed (batch 1 — auth & seeker)
- `next build` clean (typecheck + SSG ×8); local `next start` all routes 200 (incl. semua halaman & aset baru)
- Auth end-to-end terhadap project Supabase live: signup nyata (akun dibuat + email konfirmasi terkirim — terbukti via rate-limit resend), login pra-konfirmasi → `email_not_confirmed` (dipetakan jujur di UI)
- API guards: favorites/profile 401 tanpa/invalid token; `?ids=` filter benar (2 slug); OTP/media/partner stubs 501 dengan instruksi
- JS bundle grep: `signInWithPassword` + URL + publishable key ada di chunk /masuk; wiring favorit ada di chunk bersama
- Migration 0003 applied on live Neon (tabel + 2 indeks; 8 properti utuh)
- Stage scanned for credential strings before upload (0 matches; hanya nilai publik-by-design)

## In Progress

- Nothing active — next batch awaits decisions below

## Pending

- **New Neon connection string from the owner** — needed to resume live-DB builds (currently bundled-seed, identical canonical data)
- Phase 2 rest: R2 media presign/confirm real implementation, Supabase migrations (Drizzle), rate limiting, audit-log middleware
- Phase 3 rest: OTP WhatsApp (gateway), `user_profiles` sync (service key), sessions/PIN, RBAC matrix + tests, multi-role switch-profile
- Phase 4 rest: notifikasi seeker, listing CRUD mitra + quota, koleksi tematik
- Phase 5: bookings, invoices, payment verification, chats, agreements
- Phase 6–8: ecosystem batches behind feature flags; automated tests
- `config/stitch-links.ts` canonical link map (2,369 broken design hrefs)
- Package-lock.json is intentionally not committed (content-API size limits); `npm install` reproduces it — see ENVIRONMENT_SETUP.md

---

## Known Issues / Bugs

| # | Severity | Issue | Owner | Mitigation |
|---|---|---|---|---|
| 1 | 🟢 Resolved | ~~Burned Neon password in legacy docs~~ **Rotated by owner 2027-01-01** — old credential verified dead | — | docs/SECURITY_ROTATION.md runbook executed; new string never goes in the repo (env only) |
| 2 | 🟠 High | 2,369 inter-screen links broken by archive restructure | Engineering | `config/stitch-links.ts` planned (Phase 4 rest) |
| 3 | 🟠 High | Role enum divergence (7/14/~40) unresolved | Product owner | Sign-off needed before partner RBAC (PROJECT_ARCHITECTURE.md §4) |
| 4 | 🟠 Medium | Preview deployment serves bundled seed + no server-side favorites (no env injection on ZCode Sites) | — | By design; favorites degrade honestly to device-local; Vercel runbook in DEPLOYMENT_GUIDE.md serves live DB |
| 5 | 🟡 Medium | WhatsApp OTP login unavailable (gateway + phone auth off) | Engineering | Tab + endpoint explain honestly; activate with WA_OTP_GATEWAY_* |
| 6 | 🟡 Medium | Partner portal (6 halaman lengkap, batch 4) masih demo-scoped ke Ibu Rahmawati, bukan sesi login | Engineering | Phase 3 rest (partner RBAC); CRUD listing/foto/paket menyusul |
| 7 | 🟡 Low | Binary assets (logo.jpg, PWA icons) not in git; generated via script from archive | Engineering | `scripts/extract-logo.sh` documented in README/ENVIRONMENT_SETUP |
| 8 | 🟡 Low | package-lock.json not committed | Engineering | Reproducible via npm install; lockfile too large for content API |
| 9 | 🟡 Low | Email confirmation required for new accounts (Supabase default) | Product owner | Keep ON for production; can disable in dashboard for instant demo logins |

---

## Dependencies / Blockers

- **New Neon connection string** — owner sends it privately when live-DB builds should resume
- **Role enum sign-off** — blocks partner RBAC
- **Payment gateway vendor** — blocks Phase 5 endpoints
- **WhatsApp OTP gateway vendor** — blocks real OTP delivery
- **R2 credentials** — blocks real media upload (contract + validating stub ready)

---

## Testing Status

| Area | Status |
|---|---|---
| Build + typecheck | ✅ Clean |
| Manual route verification (local + live) | ✅ All 200, content verified |
| Auth flow (real Supabase) | ✅ Signup + confirmation email + error mapping verified |
| API guards (401/422/501/503) | ✅ Verified locally |
| Visual regression vs screenshots | ⬜ Phase 8 |
| Unit / E2E | ⬜ Phase 8 |

---

## Next Development Priorities

1. Owner supplies the new Neon connection string (privately) → resume live-DB builds
2. Phase 3 rest: OTP WhatsApp (gateway), `user_profiles` sync (service key), RBAC + switch-profile
3. Phase 4 rest: notifikasi, mitra listing CRUD (quota-aware) + upload foto via R2 presign
4. `config/stitch-links.ts` link map
5. Automated test baseline (Vitest + Playwright smoke on live routes)
