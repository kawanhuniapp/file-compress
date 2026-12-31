import type { Metadata } from "next";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { SearchResults } from "@/components/search-results";
import { getListings } from "@/lib/data/listings";

export const metadata: Metadata = { title: "Cari Properti di Sulawesi" };
export const dynamic = "force-static";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initial = {
    q: typeof params.q === "string" ? params.q : "",
    provinsi: typeof params.provinsi === "string" ? params.provinsi : "semua",
    tipe: typeof params.tipe === "string" ? params.tipe : "semua",
    tujuan: typeof params.tujuan === "string" ? params.tujuan : "semua",
    kost_type: typeof params.kost_type === "string" ? params.kost_type : "semua",
    harga: typeof params.harga === "string" ? params.harga : "semua",
  };
  const listings = await getListings();
  return (
    <>
      <PublicHeader active="cari" />
      <main className="flex-1">
        <div className="border-b border-light-outline-variant bg-light-surface-container-low py-gutter-lg">
          <div className="mx-auto max-w-7xl px-page-margin">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">Cari Properti</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {listings.length} listing terverifikasi di 6 provinsi Sulawesi
            </p>
          </div>
        </div>
        <SearchResults listings={listings} initial={initial} />
      </main>
      <Footer />
    </>
  );
}
