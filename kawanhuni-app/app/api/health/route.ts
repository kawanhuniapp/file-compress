import { NextResponse } from "next/server";
import { sql } from "@/lib/db/neon";
import { SUPABASE_AUTH_CONFIGURED } from "@/lib/supabase/public-config";

/** GET /api/health — deployment health check; reports active data source & integrations. */
export async function GET() {
  let source: "neon" | "bundled-seed" = process.env.NEON_DATABASE_URL ? "neon" : "bundled-seed";
  if (sql) {
    try {
      await sql`SELECT 1`;
    } catch {
      source = "bundled-seed";
    }
  }
  return NextResponse.json({
    status: "ok",
    dataSource: source,
    authConfigured: SUPABASE_AUTH_CONFIGURED,
    mediaConfigured: Boolean(
      process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY
    ),
    time: new Date().toISOString(),
  });
}
