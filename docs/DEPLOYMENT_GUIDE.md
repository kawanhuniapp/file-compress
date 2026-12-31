# DEPLOYMENT_GUIDE.md — KawanHuni

> Current deployment state + production runbook for `kawanhuni-app/`.

## Current live deployment

| Item | Value |
|---|---|
| Platform | ZCode Sites (Node server runtime) |
| URL | **https://kawanhuni-g59q.zai-ai.site** |
| Deployed | 2026-12-31, deployment id `2138568618020077568` |
| Runtime | Debian 12 · Node 24 · `bash start.sh` → `node server.js` (Next.js standalone) · 0.0.0.0:3000 |
| Package | 17.6 MB packed / 62 MB unpacked, 2,060 files |
| Health | Cloud warm-up passed (`GET /` → 200 in <1 s) |

### What the preview deployment includes

- All prerendered pages (landing, search, 8 property details, login, partner
  dashboard, 404, PWA manifest) built with **live Neon data baked at build time**.
- The REST API v1 endpoints + `/api/health`.
- **No secrets** (deployment runtime injects no env): `/api/health` reports
  `dataSource: "bundled-seed"` — API endpoints serve the bundled canonical seed
  dataset (`content/seed-listings.json`), identical to the database seed.
  The login endpoint answers 501 with setup instructions.

### Rebuilding the stage

```bash
cd kawanhuni-app
npm install && npx next build          # requires NEON_DATABASE_URL for live-data bake
rm -rf .zcode-site/stage && mkdir -p .zcode-site/stage
cp -r .next/standalone/. .zcode-site/stage/
cp -r .next/static .zcode-site/stage/.next/static
cp -r public .zcode-site/stage/public
cp /etc/zcode/.zcode/skills/site-deploy/templates/node.sh .zcode-site/stage/start.sh
chmod +x .zcode-site/stage/start.sh
zcode-site check .zcode-site/stage      # expects {"status":"live","httpStatus":200}
zcode-site deploy .zcode-site/stage    # updates the existing site
```

## Production target: Vercel (recommended, per architecture doc)

1. Import the repository in Vercel; **Root Directory: `kawanhuni-app`**.
2. Framework preset: Next.js (no build overrides needed).
3. Environment variables (Production + Preview):
   - `NEON_DATABASE_URL` — **rotated** Neon pooled connection string
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Phase 3)
   - `SUPABASE_SERVICE_ROLE_KEY` (Phase 3, server-only)
   - `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`,
     `R2_BUCKET_PUBLIC=kawanhuni-media`, `R2_BUCKET_PRIVATE=kawanhuni-kyc-private`,
     `R2_PUBLIC_CDN_URL` (Phase 2)
4. Deploy. Health check: `GET /api/health` must return `dataSource: "neon"`.
5. Domain: point `kawanhuni.id` (or equivalent) at the Vercel project, then
   seed `seo_metadata.route_pattern` rows for the canonical routes.

### Why Vercel for production

The preview on ZCode Sites is a single shared instance without env injection —
fine for review, not for real traffic or credentials. Vercel provides managed
envs, CDN, image optimization, and preview deployments per PR.

## Rollback & operations

- ZCode Sites: `zcode-site status` / `zcode-site logs <deploymentId>` /
  `zcode-site offline` / `zcode-site online`. Redeploys replace the instance.
- Vercel: instant rollback to any previous deployment from the dashboard.
- Database migrations are additive and idempotent (`0001`, `0002`); never run
  destructive DDL against the live database (master prompt rule #8).

## Post-deploy checklist

- [ ] `/api/health` → `{"status":"ok","dataSource":"neon"}`
- [ ] Landing shows 6 featured listings with covers
- [ ] `/detail-properti/kost-putri-harmoni-palu-selatan` shows unit tabs +
      room-dimension table + partner card
- [ ] `/api/v1/properties?tipe=kost` returns 3 kost listings
- [ ] Login endpoint returns 501 (expected) until Phase 3 Supabase setup
- [ ] Rotate the burned Neon credential before pointing any real traffic
