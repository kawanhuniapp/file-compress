import { NextRequest, NextResponse } from "next/server";

const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

/**
 * POST /api/v1/media/presign — integration stub (Cloudflare R2).
 *
 * Contract (PROJECT_ARCHITECTURE.md §7): authenticated caller, MIME allow-list
 * (jpeg/png/webp/avif, mp4/webm/quicktime), 10 MB image / 50 MB video cap,
 * `asset_scope` decides the bucket + key prefix (KYC → private
 * kawanhuni-kyc-private `kyc/{user_id}/…`; listing → kawanhuni-media
 * `listings/{property_id}/…`), returns a 5-minute presigned PUT.
 *
 * Requires R2_ACCOUNT_ID / R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY (+ bucket
 * names) — until then this endpoint answers 501 with setup instructions
 * instead of a fake upload URL.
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
  const mime = typeof body.mime_type === "string" ? body.mime_type : "";
  const size = typeof body.file_size_bytes === "number" ? body.file_size_bytes : -1;
  if (!ALLOWED_MIME.has(mime)) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: `mime_type tidak diizinkan. Gunakan: ${Array.from(ALLOWED_MIME).join(", ")}.`,
        },
      },
      { status: 422 }
    );
  }
  const cap = mime.startsWith("video/") ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (size <= 0 || size > cap) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: `file_size_bytes harus 1–${cap} (untuk ${mime.startsWith("video/") ? "video" : "gambar"}).`,
        },
      },
      { status: 422 }
    );
  }
  const configured = Boolean(
    process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY
  );
  if (!configured) {
    return NextResponse.json(
      {
        error: {
          code: "MEDIA_NOT_CONFIGURED",
          message:
            "Upload media belum dikonfigurasi. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, dan R2_SECRET_ACCESS_KEY (bucket kawanhuni-media / kawanhuni-kyc-private) sesuai docs/ENVIRONMENT_SETUP.md.",
        },
      },
      { status: 501 }
    );
  }
  // R2 integration lands with the partner listing CRUD batch — the request
  // shape above is already validated exactly as the real endpoint will be.
  return NextResponse.json(
    { error: { code: "NOT_IMPLEMENTED", message: "Integrasi R2 presign menyusul bersama CRUD listing mitra." } },
    { status: 501 }
  );
}
