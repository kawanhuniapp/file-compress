import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/v1/auth/login — server-side login is intentionally NOT wired yet.
 *
 * Email/password login is live and happens in the browser via the Supabase SDK
 * (components/login-form.tsx) — the session is issued and refreshed by
 * Supabase directly, no server round-trip needed. This route remains the
 * documented home for the server-issued session flow (WhatsApp OTP login and
 * session cookies), which activates together with the OTP gateway
 * (WA_OTP_GATEWAY_*). Until then it answers 501 honestly — never a fake token.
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
  return NextResponse.json(
    {
      error: {
        code: "USE_CLIENT_AUTH",
        message:
          "Login email aktif langsung di browser melalui Supabase SDK (halaman /masuk). Endpoint ini akan menjadi jalur login OTP WhatsApp / sesi server setelah gateway dikonfigurasi (WA_OTP_GATEWAY_URL, WA_OTP_GATEWAY_KEY).",
      },
    },
    { status: 501 }
  );
}
