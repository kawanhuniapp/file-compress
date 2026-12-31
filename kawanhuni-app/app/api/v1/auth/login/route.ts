import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/v1/auth/login — integration stub (Phase 3).
 *
 * Supabase Auth is the identity provider (PROJECT_ARCHITECTURE.md §5) and
 * requires NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY to be
 * configured. Until then this endpoint answers 501 with setup instructions
 * instead of pretending to authenticate. Never returns a fake token.
 */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: { code: "BAD_REQUEST", message: "Body JSON tidak valid." } },
      { status: 400 }
    );
  }
  const mode = body.mode === "whatsapp" ? "whatsapp" : "email";
  const identifier = mode === "whatsapp" ? body.whatsapp : body.email;
  if (typeof identifier !== "string" || identifier.length < 3) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: `Mohon isi ${mode === "whatsapp" ? "nomor WhatsApp" : "email"} yang valid.` } },
      { status: 422 }
    );
  }
  if (typeof body.password !== "string" || body.password.length < 8) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Kata sandi minimal 8 karakter." } },
      { status: 422 }
    );
  }
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  if (!configured) {
    return NextResponse.json(
      {
        error: {
          code: "AUTH_NOT_CONFIGURED",
          message:
            "Autentikasi belum dikonfigurasi. Set NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY sesuai docs/ENVIRONMENT_SETUP.md (Phase 3).",
        },
      },
      { status: 501 }
    );
  }
  // Supabase integration lands in Phase 3 — request shape is already validated.
  return NextResponse.json(
    { error: { code: "NOT_IMPLEMENTED", message: "Integrasi Supabase Auth dijadwalkan pada Phase 3." } },
    { status: 501 }
  );
}
