import { NextResponse } from "next/server";
import { sql } from "@/lib/db/neon";

/** GET /api/health — deployment health check; reports active data source. */
export async function GET() {
  let source: "neon" | "bundled-seed" = process.env.NEON_DATABASE_URL ? "neon" : "bundled-seed";
  if (sql) {
    try {
      await sql`SELECT 1`;
    } catch {
      source = "bundled-seed";
    }
  }
  return NextResponse.json({ status: "ok", dataSource: source, time: new Date().toISOString() });
}
