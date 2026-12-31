import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/v1/otp/request — integration stub (WhatsApp OTP).
 *
 * Contract (from the handoff doc): 6-digit code, valid 180 s, resend cooldown
 * 60 s, rate-limited per phone number. Requires a WhatsApp gateway vendor and
 * WA_OTP_GATEWAY_URL + WA_OTP_GATEWAY_KEY env (not yet chosen/configured).
 * Until then this endpoint answers 501 with setup instructions — it never
 * returns a fake code or pretends to have sent one.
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
  const whatsapp = typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
  if (!/^(\+?62|0)8[0-9\s-]{7,16}$/.test(whatsapp)) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Nomor WhatsApp Indonesia tidak valid." } },
      { status: 422 }
    );
  }
  return NextResponse.json(
    {
      error: {
        code: "OTP_GATEWAY_NOT_CONFIGURED",
        message:
          "OTP WhatsApp belum dikonfigurasi. Set WA_OTP_GATEWAY_URL dan WA_OTP_GATEWAY_KEY (vendor gateway) sesuai docs/ENVIRONMENT_SETUP.md, lalu aktifkan phone auth di dashboard Supabase.",
      },
    },
    { status: 501 }
  );
}
