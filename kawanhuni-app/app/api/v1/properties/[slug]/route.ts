import { NextRequest, NextResponse } from "next/server";
import { getListingBySlug } from "@/lib/data/listings";

/** GET /api/v1/properties/:slug — detail + foto + tipe kamar + profil mitra. */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    const property = await getListingBySlug(slug);
    if (!property) {
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: `Properti dengan slug '${slug}' tidak ditemukan.` } },
        { status: 404 }
      );
    }
    return NextResponse.json({ data: property });
  } catch (err) {
    console.error("[api/v1/properties/:slug] GET failed:", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Gagal memuat detail properti." } },
      { status: 500 }
    );
  }
}
