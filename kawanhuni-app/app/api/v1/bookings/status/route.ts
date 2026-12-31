import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db/neon";

const CODE_RE = /^INV-KH-\d{8}-[A-Z0-9]{2,10}$/i;

/**
 * GET /api/v1/bookings/status?code=INV-KH-YYYYMMDD-XXXX
 * Public booking status lookup by receipt code (the code itself is the
 * capability token — it is unique and only shown to the booker).
 * Backed by Neon `bookings`; answers honestly when the code is unknown
 * (404) or the database is not configured / unreachable (503). Never
 * fabricates a booking.
 */
export async function GET(req: NextRequest) {
  const code = (req.nextUrl.searchParams.get("code") ?? "").trim().toUpperCase();
  if (!CODE_RE.test(code)) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Format kode tidak valid. Gunakan format INV-KH-YYYYMMDD-XXXX dari kwitansi digital Anda.",
        },
      },
      { status: 422 }
    );
  }
  if (!sql) {
    return NextResponse.json(
      {
        error: {
          code: "DB_NOT_CONFIGURED",
          message: "Basis data booking belum dikonfigurasi pada server ini (NEON_DATABASE_URL).",
        },
      },
      { status: 503 }
    );
  }
  try {
    const rows = await sql`
      SELECT b.invoice_code, b.booking_type, b.status, b.total_amount_idr,
             b.created_at, b.expires_at,
             p.title AS property_title, p.slug AS property_slug, p.city AS property_city
      FROM bookings b
      JOIN properties p ON p.id = b.property_id
      WHERE UPPER(b.invoice_code) = ${code}
      LIMIT 1
    `;
    if (rows.length === 0) {
      return NextResponse.json(
        {
          error: {
            code: "BOOKING_NOT_FOUND",
            message: "Booking dengan kode tersebut tidak ditemukan. Periksa kembali kode kwitansi Anda.",
          },
        },
        { status: 404 }
      );
    }
    const b = rows[0] as Record<string, unknown>;
    return NextResponse.json({
      data: {
        code: String(b.invoice_code),
        booking_type: String(b.booking_type),
        status: String(b.status),
        total_amount_idr: Number(b.total_amount_idr),
        created_at: String(b.created_at),
        expires_at: b.expires_at ? String(b.expires_at) : null,
        property: {
          title: String(b.property_title),
          slug: String(b.property_slug),
          city: String(b.property_city),
        },
      },
    });
  } catch (err) {
    // Neon configured but unreachable (stale credential, network) degrades to
    // 503 rather than 500 — the app's honest "storage unavailable" contract.
    console.error("[api/v1/bookings/status] GET failed:", err);
    return NextResponse.json(
      {
        error: {
          code: "DB_UNREACHABLE",
          message: "Basis data booking tidak dapat dihubungi saat ini. Silakan coba beberapa saat lagi.",
        },
      },
      { status: 503 }
    );
  }
}
