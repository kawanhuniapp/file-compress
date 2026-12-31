import { NextRequest, NextResponse } from "next/server";
import { getListings, type PropertyType, type ListingPurpose, type KostType } from "@/lib/data/listings";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET /api/v1/properties
 * Search & filter listings (architecture doc §2 "Properti Publik").
 * Query: q, provinsi, kota, tipe, tujuan, kost_type, harga_min, harga_max, ids
 */
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const idsParam = sp.get("ids");
    const ids = idsParam
      ? Array.from(
          new Set(
            idsParam
              .split(",")
              .map((s) => s.trim())
              .filter((s) => UUID_RE.test(s))
          )
        ).slice(0, 50)
      : undefined;
    const items = await getListings({
      q: sp.get("q") ?? undefined,
      province: sp.get("provinsi") ?? undefined,
      city: sp.get("kota") ?? undefined,
      type: (sp.get("tipe") as PropertyType | "semua") ?? undefined,
      purpose: (sp.get("tujuan") as ListingPurpose | "semua") ?? undefined,
      kost_type: (sp.get("kost_type") as KostType | "semua") ?? undefined,
      min_price: sp.get("harga_min") ? Number(sp.get("harga_min")) : undefined,
      max_price: sp.get("harga_max") ? Number(sp.get("harga_max")) : undefined,
      ids: ids && ids.length > 0 ? ids : undefined,
    });
    return NextResponse.json({
      data: items,
      meta: { total: items.length, per_page: 24, page: 1 },
    });
  } catch (err) {
    console.error("[api/v1/properties] GET failed:", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Gagal memuat daftar properti." } },
      { status: 500 }
    );
  }
}
