import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db/neon";
import { verifyBearerToken } from "@/lib/supabase/server";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function unauthorized(message: string, code = "UNAUTHORIZED") {
  return NextResponse.json({ error: { code, message } }, { status: 401 });
}

/**
 * GET /api/v1/favorites — the signed-in seeker's favorite property ids.
 * Authorization: Bearer <supabase access token> (verified server-side).
 */
export async function GET(req: NextRequest) {
  const auth = await verifyBearerToken(req);
  if (auth.error) return unauthorized(auth.error.message, auth.error.code);

  if (!sql) {
    return NextResponse.json(
      {
        error: {
          code: "DB_NOT_CONFIGURED",
          message:
            "Penyimpanan favorit server belum dikonfigurasi (NEON_DATABASE_URL). Favorit tetap tersimpan di perangkat Anda.",
        },
      },
      { status: 503 }
    );
  }
  try {
    const rows = await sql`
      SELECT property_id FROM seeker_favorites
      WHERE supabase_user_id = ${auth.user.id}::uuid
      ORDER BY created_at DESC
    `;
    return NextResponse.json({
      data: (rows as Record<string, unknown>[]).map((r) => ({ property_id: String(r.property_id) })),
    });
  } catch (err) {
    // Neon configured but unreachable degrades to 503 — the honest
    // "storage unavailable" contract (client favorites stay device-local).
    console.error("[api/v1/favorites] GET failed:", err);
    return NextResponse.json(
      {
        error: {
          code: "DB_UNREACHABLE",
          message: "Penyimpanan favorit tidak dapat dihubungi saat ini. Favorit tetap tersimpan di perangkat Anda.",
        },
      },
      { status: 503 }
    );
  }
}

/**
 * POST /api/v1/favorites — add one or many favorites.
 * Body: { property_id: uuid } or { ids: uuid[] } (max 50).
 */
export async function POST(req: NextRequest) {
  const auth = await verifyBearerToken(req);
  if (auth.error) return unauthorized(auth.error.message, auth.error.code);

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: { code: "BAD_REQUEST", message: "Body JSON tidak valid." } },
      { status: 400 }
    );
  }
  const rawIds: unknown = Array.isArray(body.ids)
    ? body.ids
    : typeof body.property_id === "string"
      ? [body.property_id]
      : [];
  const ids = Array.from(
    new Set((rawIds as unknown[]).filter((x): x is string => typeof x === "string" && UUID_RE.test(x)))
  );
  if (ids.length === 0) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "property_id / ids (UUID) wajib diisi." } },
      { status: 422 }
    );
  }
  if (ids.length > 50) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Maksimal 50 properti per permintaan." } },
      { status: 422 }
    );
  }

  if (!sql) {
    return NextResponse.json(
      {
        error: {
          code: "DB_NOT_CONFIGURED",
          message:
            "Penyimpanan favorit server belum dikonfigurasi (NEON_DATABASE_URL). Favorit tetap tersimpan di perangkat Anda.",
        },
      },
      { status: 503 }
    );
  }
  try {
    // Only insert ids that reference an existing property (the FK enforces it,
    // but filtering first gives a clean, idempotent result). One statement per
    // id keeps the query shape driver-simple over the HTTP pooler.
    const db = sql;
    await Promise.all(
      ids.map((id) => db`
        INSERT INTO seeker_favorites (supabase_user_id, property_id)
        SELECT ${auth.user.id}::uuid, p.id FROM properties p
        WHERE p.id = ${id}::uuid AND p.deleted_at IS NULL
        ON CONFLICT (supabase_user_id, property_id) DO NOTHING
      `)
    );
    return NextResponse.json({ data: { ok: true, added: ids.length } }, { status: 201 });
  } catch (err) {
    console.error("[api/v1/favorites] POST failed:", err);
    return NextResponse.json(
      {
        error: {
          code: "DB_UNREACHABLE",
          message: "Penyimpanan favorit tidak dapat dihubungi saat ini. Favorit tetap tersimpan di perangkat Anda.",
        },
      },
      { status: 503 }
    );
  }
}
