import { NextRequest, NextResponse } from "next/server";

/**
 * /api/v1/partner/properties — integration stub (partner listing CRUD).
 *
 * Contract: authenticated partner (Supabase JWT) whose `partners` row has an
 * active subscription; GET lists own listings, POST creates a draft property
 * (+ rooms, media metadata). Writes to Neon `properties`; photos go through
 * POST /api/v1/media/presign. Activates together with partner RBAC
 * (Phase 3 full + Phase 4 CRUD batch) — until then 501 with setup context,
 * never a fake success.
 */
async function stub() {
  return NextResponse.json(
    {
      error: {
        code: "PARTNER_AUTH_NOT_READY",
        message:
          "CRUD listing mitra belum aktif: menunggu autentikasi mitra + RBAC (fase berikutnya) dan konfigurasi R2 untuk foto. Dashboard mitra saat ini menampilkan data demo berlabel.",
      },
    },
    { status: 501 }
  );
}

export async function GET(_req: NextRequest) {
  return stub();
}

export async function POST(req: NextRequest) {
  // Validate the shape so early integrators get real feedback.
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: { code: "BAD_REQUEST", message: "Body JSON tidak valid." } },
      { status: 400 }
    );
  }
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const price = typeof body.price_idr === "number" ? body.price_idr : NaN;
  if (title.length < 5) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "title minimal 5 karakter." } },
      { status: 422 }
    );
  }
  if (!Number.isFinite(price) || price < 0) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "price_idr (integer IDR) wajib diisi." } },
      { status: 422 }
    );
  }
  return stub();
}
