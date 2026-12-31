/**
 * Supabase public configuration.
 *
 * The URL + publishable (anon) key are PUBLIC BY DESIGN — they ship in every
 * Supabase app's client bundle and are protected by Row Level Security, not by
 * secrecy (see Supabase docs: "anon key … is designed to be public"). They are
 * also already present in the legacy design docs committed in this repository,
 * so treating them as secrets would provide no security. They are NOT the
 * service-role key, which is a real secret and must only ever live in
 * server-side environment variables (SUPABASE_SERVICE_ROLE_KEY).
 *
 * Values can be overridden via NEXT_PUBLIC_SUPABASE_URL /
 * NEXT_PUBLIC_SUPABASE_ANON_KEY (see .env.example); the fallbacks below are
 * the project's own publishable credentials so the public preview deployment
 * works out of the box.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://xnzhmggpuzmzqjntqafz.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_YMjDaihOfwGYpNg0iDUwSA_MeDyWF25";

/** Auth is usable whenever URL + publishable key are known (both public). */
export const SUPABASE_AUTH_CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
