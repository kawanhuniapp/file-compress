# SECURITY_ROTATION.md — KawanHuni Credential Rotation Runbook

> Who executes this: **the product owner (repo admin)** — rotation happens in
> the Neon & Supabase dashboards and requires account ownership. This document
> is the precise checklist (PROJECT_AUDIT.md risk #1 / IMPLEMENTATION_PROGRESS
> known issue #1).

## What is actually exposed

| Credential | Where it appears | Actual sensitivity | Action |
|---|---|---|---|
| **Neon database password** (`npg_…` in the pooled connection string) | Legacy design docs committed in repo history | 🔴 **Real secret** — grants full read/write to the operational DB | **Rotate (mandatory)** |
| Supabase project URL | Legacy design docs | 🟢 Public by design (appears in every app's client bundle) | None — but see "housekeeping" |
| Supabase anon/publishable key (`sb_publishable_…`) | Legacy design docs + `lib/supabase/public-config.ts` (intentional fallback) | 🟢 Public by design — protected by Row Level Security, not secrecy | None |
| Supabase service-role key | **Never committed** (placeholder only) | 🔴 Secret if ever set | Keep out of git; env only |
| R2 access keys | Never committed (placeholders only) | 🔴 Secret | Keep out of git; env only |

The Supabase URL + publishable key being public is the platform's own security
model — no data is reachable through them beyond RLS policies. **The only
credential that must be rotated is the Neon password.**

## Step-by-step rotation (Neon)

1. Sign in at https://console.neon.tech → project `kawanhuni…` (region:
   ap-southeast-1).
2. **Dashboard → Roles** (or SQL editor) → rotate the `neondb_owner` password:
   `ALTER ROLE neondb_owner WITH PASSWORD '<new-strong-password>';`
   (or use the console's "Reset password" action).
3. Copy the new **pooled** connection string — host
   `…-pooler.ap-southeast-1.aws.neon.tech`, `sslmode=require`.
4. Update the environment variable everywhere it is used:
   - local: `kawanhuni-app/.env.local` → `NEON_DATABASE_URL`
   - hosting: Vercel project env / any runtime env
   - ⚠️ Never in the repository — `.env*` is gitignored and stays that way.
5. Verify: `curl $SITE/api/health` → `"dataSource":"neon"`.
6. Optional but recommended: because the old password lived in git history,
   consider a Neon **project branch restore/reset** only if you treat the old
   data as compromised — the seeded demo data is disposable, so this is cheap.

## Step-by-step hardening (Supabase)

1. https://supabase.com/dashboard → the project.
2. **Authentication → Providers → Email**: keep "Confirm email" ON for
   production. For a demo where you want instant login, it can be turned OFF
   (the app handles both states honestly).
3. **Authentication → URL Configuration**: set the Site URL to the production
   domain and add redirect URLs; confirmation emails then link to the app.
4. **Database → Policies**: confirm RLS is enabled on all public.* tables
   (the Supabase migration doc ships the self-select/update policies).
5. Service-role key (`SUPABASE_SERVICE_ROLE_KEY`): when Phase 3 server-side
   profile sync activates, set it as a **server-only** env var. Never in
   client code, never in git.

## After rotation

- Update `docs/IMPLEMENTATION_PROGRESS.md` known issue #1 to resolved.
- Re-run the sandbox verification build against the rotated URL to confirm.

## Why the repo keeps the legacy docs

PROJECT_AUDIT.md documents the exposure as the audit trail; the legacy files
stay in git history for reference. Rotating the password makes the committed
string harmless — that is the remediation, alongside never re-introducing
secrets into docs.
