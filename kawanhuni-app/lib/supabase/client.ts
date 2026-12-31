"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./public-config";

let cached: SupabaseClient | null = null;

/**
 * Browser Supabase client — auth only (the anon/publishable key never grants
 * data access beyond RLS policies). Returns null when unconfigured so callers
 * can render an honest "belum dikonfigurasi" state instead of crashing.
 */
export function getSupabaseBrowser(): SupabaseClient | null {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  if (!cached) {
    cached = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return cached;
}
