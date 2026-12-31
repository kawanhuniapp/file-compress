import { createClient, type User } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_AUTH_CONFIGURED } from "./public-config";

export type VerifyResult =
  | { user: User; error?: undefined }
  | { user?: undefined; error: { status: number; code: string; message: string } };

/**
 * Verifies a Supabase access token sent as `Authorization: Bearer <jwt>`.
 *
 * Token verification only needs the publishable key (the JWT signature check
 * is done against the project's JWKS), so no service-role key is required.
 * Used by /api/v1 route handlers to resolve the caller's identity.
 */
export async function verifyBearerToken(req: Request): Promise<VerifyResult> {
  if (!SUPABASE_AUTH_CONFIGURED) {
    return {
      error: {
        status: 501,
        code: "AUTH_NOT_CONFIGURED",
        message: "Supabase belum dikonfigurasi (NEXT_PUBLIC_SUPABASE_URL/ANON_KEY).",
      },
    };
  }
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) {
    return {
      error: { status: 401, code: "MISSING_TOKEN", message: "Token akses diperlukan (Bearer)." },
    };
  }
  const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) {
    return {
      error: { status: 401, code: "INVALID_TOKEN", message: "Token akses tidak valid atau kedaluwarsa." },
    };
  }
  return { user: data.user };
}
