/**
 * Neon PostgreSQL serverless client — operational data store.
 * Server-side only (never import from client components).
 * Returns null when NEON_DATABASE_URL is not configured; callers fall back
 * to the bundled canonical seed dataset (see lib/data/listings.ts).
 */
import { neon } from "@neondatabase/serverless";

export const sql = process.env.NEON_DATABASE_URL
  ? neon(process.env.NEON_DATABASE_URL)
  : null;
