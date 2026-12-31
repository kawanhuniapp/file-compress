import { NextRequest, NextResponse } from "next/server";
import { verifyBearerToken } from "@/lib/supabase/server";

/**
 * GET /api/v1/auth/profile — resolves the caller's Supabase identity from a
 * Bearer access token. Token verification uses the publishable key only.
 */
export async function GET(req: NextRequest) {
  const auth = await verifyBearerToken(req);
  if (auth.error) {
    return NextResponse.json(
      { error: { code: auth.error.code, message: auth.error.message } },
      { status: auth.error.status }
    );
  }
  const u = auth.user;
  return NextResponse.json({
    data: {
      id: u.id,
      email: u.email,
      full_name: (u.user_metadata?.full_name as string | undefined) ?? null,
      email_confirmed: Boolean(u.email_confirmed_at),
      created_at: u.created_at,
    },
  });
}
