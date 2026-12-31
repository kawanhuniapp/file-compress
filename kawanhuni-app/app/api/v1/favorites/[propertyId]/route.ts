import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db/neon";
import { verifyBearerToken } from "@/lib/supabase/server";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** DELETE /api/v1/favorites/[propertyId] — remove one favorite. */
export async function DELETE(req: NextRequest, ctx: { params: Promise<{ propertyId: string }> }) {
  const { propertyId } = await ctx.params;
  const auth = await verifyBearerToken(req);
  if (auth.error) {
    return NextResponse.json(
      { error: { code: auth.error.code, message: auth.error.message } },
      { status: auth.error.status }
    );
  }
  if (!UUID_RE.test(propertyId)) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "ID properti (UUID) tidak valid." } },
      { status: 422 }
    );
  }
  if (!sql) {
    return NextResponse.json(
      {
        error: {
          code: "DB_NOT_CONFIGURED",
          message: "Penyimpanan favorit server belum dikonfigurasi (NEON_DATABASE_URL).",
        },
      },
      { status: 503 }
    );
  }
  try {
    await sql`
      DELETE FROM seeker_favorites
      WHERE supabase_user_id = ${auth.user.id}::uuid AND property_id = ${propertyId}::uuid
    `;
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    console.error("[api/v1/favorites] DELETE failed:", err);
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
