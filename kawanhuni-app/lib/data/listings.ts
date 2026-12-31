/**
 * KawanHuni listing data layer.
 *
 * Primary source: Neon PostgreSQL (properties / property_rooms /
 * property_room_dimensions / media_assets_r2 / instant_survey_slots) — the
 * operational store of the tri-storage architecture.
 *
 * Fallback: content/seed-listings.json — the canonical demo dataset generated
 * from the same seed as the database (drizzle/neon/0002_seed_demo_listings.sql).
 * Used when NEON_DATABASE_URL is not configured (e.g. the public preview
 * deployment) or when the database is unreachable, so the app degrades
 * gracefully instead of erroring. Never a *hidden* mock: /api/health reports
 * which source is active.
 */
import { sql } from "@/lib/db/neon";
import seedData from "@/content/seed-listings.json";
import { getPartner } from "@/lib/partners";

export type PropertyType = "kost" | "rumah" | "apartemen" | "ruko" | "tanah" | "villa" | "gudang";
export type ListingPurpose = "sewa" | "jual" | "harian";
export type KostType = "putra" | "putri" | "campur";

export interface MediaAsset {
  asset_scope: string;
  cdn_url: string;
  sort_order: number;
  is_primary: boolean;
}

export interface UnitType {
  room_name: string;
  room_size_label: string;
  monthly_price_idr: number;
  total_units: number;
  available_units: number;
  amenities: string[];
}

export interface RoomDimension {
  room_type: string;
  room_label: string;
  dimension_label: string;
}

export interface SurveySlot {
  available_date: string;
  slot_window: string;
}

export interface PropertySummary {
  id: string;
  slug: string;
  title: string;
  property_type: PropertyType;
  listing_purpose: ListingPurpose;
  kost_type: KostType | null;
  province: string;
  city: string;
  district: string;
  price_idr: number;
  price_period: string;
  bedrooms: number;
  bathrooms: number;
  facilities: string[];
  is_instant_survey: boolean;
  is_featured_in_app: boolean;
  quality_score: number;
  cover_url?: string | null;
}

export interface PropertyDetail extends PropertySummary {
  address_detail: string;
  description: string;
  deposit_idr: number;
  land_area_m2: number | null;
  building_area_m2: number | null;
  units: UnitType[];
  room_dimensions: RoomDimension[];
  media: MediaAsset[];
  survey_slots: SurveySlot[];
  partner_id: string;
}

export interface ListingFilters {
  q?: string;
  province?: string;
  city?: string;
  type?: PropertyType | "semua";
  purpose?: ListingPurpose | "semua";
  kost_type?: KostType | "semua";
  min_price?: number;
  max_price?: number;
  /** Restrict to specific property ids (e.g. a seeker's favorites). */
  ids?: string[];
}

const PURPOSE_LABEL: Record<string, string> = {
  sewa: "Sewa",
  jual: "Dijual",
  harian: "Sewa Harian",
};

export const propertyTypeLabel = (t: PropertyType | string): string => {
  const map: Record<string, string> = {
    kost: "Kost",
    rumah: "Rumah",
    apartemen: "Apartemen",
    ruko: "Ruko",
    tanah: "Tanah",
    villa: "Vila",
    gudang: "Gudang",
  };
  return map[t] ?? t;
};

export const purposeLabel = (p: string): string => PURPOSE_LABEL[p] ?? p;

// ---------------------------------------------------------------------------
// Fallback dataset (canonical seed, bundled)
// ---------------------------------------------------------------------------
function fallbackSummaries(): PropertySummary[] {
  const seed = seedData as unknown as PropertyDetail[];
  return seed.map((p) => ({
    id: p.id, slug: p.slug, title: p.title, property_type: p.property_type,
    listing_purpose: p.listing_purpose, kost_type: p.kost_type, province: p.province,
    city: p.city, district: p.district, price_idr: p.price_idr, price_period: p.price_period,
    bedrooms: p.bedrooms, bathrooms: p.bathrooms, facilities: p.facilities,
    is_instant_survey: p.is_instant_survey, is_featured_in_app: p.is_featured_in_app,
    quality_score: p.quality_score,
    cover_url: p.media.find((m: MediaAsset) => m.is_primary)?.cdn_url ?? p.media[0]?.cdn_url ?? null,
  }));
}

function applyFilters(list: PropertySummary[], f: ListingFilters): PropertySummary[] {
  const q = f.q?.toLowerCase();
  return list.filter((p) => {
    if (f.ids && f.ids.length > 0 && !f.ids.includes(p.id)) return false;
    if (f.province && f.province !== "semua" && p.province !== f.province) return false;
    if (f.city && f.city.toLowerCase() !== p.city.toLowerCase()) return false;
    if (f.type && f.type !== "semua" && p.property_type !== f.type) return false;
    if (f.purpose && f.purpose !== "semua" && p.listing_purpose !== f.purpose) return false;
    if (f.kost_type && f.kost_type !== "semua" && p.kost_type !== f.kost_type) return false;
    if (typeof f.min_price === "number" && p.price_idr < f.min_price) return false;
    if (typeof f.max_price === "number" && p.price_idr > f.max_price) return false;
    if (q) {
      const hay = `${p.title} ${p.city} ${p.province} ${p.district} ${p.property_type}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
export async function getListings(filters: ListingFilters = {}): Promise<PropertySummary[]> {
  if (sql) {
    try {
      const rows = await sql`
        SELECT p.id, p.slug, p.title, p.property_type, p.listing_purpose, p.kost_type,
               p.province, p.city, p.district, p.price_idr, p.price_period,
               p.bedrooms, p.bathrooms, p.facilities_json,
               p.is_instant_survey, p.is_featured_in_app, p.quality_score,
               (SELECT m.cdn_url FROM media_assets_r2 m
                 WHERE m.property_id = p.id AND m.is_primary = TRUE LIMIT 1) AS cover_url
        FROM properties p
        WHERE p.deleted_at IS NULL AND p.listing_status = 'active'
        ORDER BY p.is_featured_in_app DESC, p.quality_score DESC, p.created_at DESC
      `;
      const list: PropertySummary[] = rows.map((r: Record<string, unknown>) => ({
        id: String(r.id), slug: String(r.slug), title: String(r.title),
        property_type: r.property_type as PropertyType,
        listing_purpose: r.listing_purpose as ListingPurpose,
        kost_type: (r.kost_type as KostType | null) ?? null,
        province: String(r.province), city: String(r.city), district: String(r.district),
        price_idr: Number(r.price_idr), price_period: String(r.price_period),
        bedrooms: Number(r.bedrooms), bathrooms: Number(r.bathrooms),
        facilities: (r.facilities_json as string[]) ?? [],
        is_instant_survey: Boolean(r.is_instant_survey),
        is_featured_in_app: Boolean(r.is_featured_in_app),
        quality_score: Number(r.quality_score),
        cover_url: (r.cover_url as string | null) ?? null,
      }));
      // ids filter is applied in SQL when provided (favorites lookups).
      if (filters.ids && filters.ids.length > 0) {
        const idSet = new Set(filters.ids);
        return list.filter((p) => idSet.has(p.id));
      }
      return applyFilters(list, filters);
    } catch (err) {
      console.warn("[listings] Neon query failed, using bundled seed dataset:", err instanceof Error ? err.message : err);
    }
  }
  return applyFilters(fallbackSummaries(), filters);
}

export async function getFeaturedListings(limit = 6): Promise<PropertySummary[]> {
  const list = await getListings();
  return list.filter((p) => p.is_featured_in_app).slice(0, limit);
}

export async function getListingBySlug(slug: string): Promise<PropertyDetail | null> {
  if (sql) {
    try {
      const rows = await sql`
        SELECT * FROM properties WHERE slug = ${slug} AND deleted_at IS NULL LIMIT 1
      `;
      if (rows.length === 0) return null;
      const p = rows[0] as Record<string, unknown>;
      const [units, dims, media, slots] = await Promise.all([
        sql`SELECT room_name, room_size_label, monthly_price_idr, total_units, available_units, amenities_json
            FROM property_rooms WHERE property_id = ${p.id as string} AND is_active = TRUE
            ORDER BY monthly_price_idr ASC`,
        sql`SELECT room_type, room_label, dimension_label
            FROM property_room_dimensions WHERE property_id = ${p.id as string}
            ORDER BY room_type, room_label`,
        sql`SELECT asset_scope, cdn_url, sort_order, is_primary
            FROM media_assets_r2 WHERE property_id = ${p.id as string}
            ORDER BY is_primary DESC, sort_order ASC`,
        sql`SELECT available_date::text, slot_window FROM instant_survey_slots
            WHERE property_id = ${p.id as string} AND is_booked = FALSE
            ORDER BY available_date ASC LIMIT 4`,
      ]);
      return {
        id: String(p.id), slug: String(p.slug), title: String(p.title),
        property_type: p.property_type as PropertyType,
        listing_purpose: p.listing_purpose as ListingPurpose,
        kost_type: (p.kost_type as KostType | null) ?? null,
        province: String(p.province), city: String(p.city), district: String(p.district),
        address_detail: String(p.address_detail),
        price_idr: Number(p.price_idr), price_period: String(p.price_period),
        deposit_idr: Number(p.deposit_idr ?? 0),
        land_area_m2: p.land_area_m2 != null ? Number(p.land_area_m2) : null,
        building_area_m2: p.building_area_m2 != null ? Number(p.building_area_m2) : null,
        bedrooms: Number(p.bedrooms), bathrooms: Number(p.bathrooms),
        facilities: (p.facilities_json as string[]) ?? [],
        description: String(p.description ?? ""),
        is_instant_survey: Boolean(p.is_instant_survey),
        is_featured_in_app: Boolean(p.is_featured_in_app),
        quality_score: Number(p.quality_score),
        units: units.map((u: Record<string, unknown>) => ({
          room_name: String(u.room_name), room_size_label: String(u.room_size_label),
          monthly_price_idr: Number(u.monthly_price_idr), total_units: Number(u.total_units),
          available_units: Number(u.available_units), amenities: (u.amenities_json as string[]) ?? [],
        })),
        room_dimensions: dims.map((d: Record<string, unknown>) => ({
          room_type: String(d.room_type), room_label: String(d.room_label),
          dimension_label: String(d.dimension_label),
        })),
        media: media.map((m: Record<string, unknown>) => ({
          asset_scope: String(m.asset_scope), cdn_url: String(m.cdn_url),
          sort_order: Number(m.sort_order), is_primary: Boolean(m.is_primary),
        })),
        survey_slots: slots.map((s: Record<string, unknown>) => ({
          available_date: String(s.available_date), slot_window: String(s.slot_window),
        })),
        partner_id: String(p.supabase_partner_id),
      };
    } catch (err) {
      console.warn("[listings] Neon detail query failed, using bundled seed dataset:", err instanceof Error ? err.message : err);
    }
  }
  const fb = (seedData as unknown as PropertyDetail[]).find((p) => p.slug === slug);
  return fb ?? null;
}

export async function getAllSlugs(): Promise<string[]> {
  const list = await getListings();
  return list.map((p) => p.slug);
}

/**
 * Full property details owned by one partner (by the logical Supabase
 * partner UUID). Used by the partner portal until partner sessions land.
 */
export async function getPartnerProperties(partnerId: string): Promise<PropertyDetail[]> {
  const slugs = await getAllSlugs();
  const details = await Promise.all(slugs.map((slug) => getListingBySlug(slug)));
  return details
    .filter((p): p is PropertyDetail => p !== null && p.partner_id === partnerId)
    .sort((a, b) => b.quality_score - a.quality_score);
}

export { getPartner };

// Client-safe re-exports (formatting helpers live in lib/utils).
export { formatRupiah, formatRupiahShort, pricePeriodLabel } from "@/lib/utils";
