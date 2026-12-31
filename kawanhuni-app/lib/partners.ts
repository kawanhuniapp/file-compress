/**
 * Partner display references.
 *
 * The tri-storage architecture keeps partner records in Supabase
 * (`partners` table, PROJECT_ARCHITECTURE.md §3) joined to Neon listings via
 * the logical FK `supabase_partner_id`. Until the Supabase partner registry is
 * wired in Phase 3, this local reference provides the join data for the
 * canonical seed partners — the same UUIDs used in
 * drizzle/neon/0002_seed_demo_listings.sql.
 */
import partners from "@/content/partners.json";

export interface PartnerRef {
  id: string;
  name: string;
  role: string;
  initials: string;
  city: string;
}

export function getPartner(id: string): PartnerRef {
  const found = (partners as PartnerRef[]).find((p) => p.id === id);
  return found ?? { id, name: "Mitra KawanHuni", role: "Mitra", initials: "KH", city: "Sulawesi" };
}
