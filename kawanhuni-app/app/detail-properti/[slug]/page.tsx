import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, Zap, MapPin, Verified } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { Chip } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { UnitTabs } from "@/components/unit-tabs";
import { FavoriteButton } from "@/components/favorite-button";
import { getListingBySlug, getAllSlugs, pricePeriodLabel, propertyTypeLabel, purposeLabel } from "@/lib/data/listings";
import { formatRupiah } from "@/lib/utils";

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getListingBySlug(slug);
  return {
    title: p ? p.title : "Detail Properti",
    description: p ? p.description.slice(0, 155) : undefined,
  };
}

export default async function DetailPropertiPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getListingBySlug(slug);
  if (!p) notFound();
  const partner = (await import("@/lib/partners")).getPartner(p.partner_id);

  return (
    <>
      <PublicHeader active="cari" />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-page-margin py-gutter-lg">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant">
            <Link href="/" className="hover:text-accent">Beranda</Link>
            <span aria-hidden>/</span>
            <span>{p.province}</span>
            <span aria-hidden>/</span>
            <span>{p.city}</span>
            <span aria-hidden>/</span>
            <span className="text-light-on-surface">{p.title}</span>
          </nav>

          <div className="mt-gutter-md grid gap-gutter-xl lg:grid-cols-12">
            {/* Main column — min-w-0 so the 420px room-dimensions table scrolls
                inside its overflow-x-auto wrapper instead of stretching the
                grid track past the 390px mobile viewport. */}
            <div className="flex min-w-0 flex-col gap-gutter-xl lg:col-span-8">
              <Gallery media={p.media} title={p.title} />

              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {p.kost_type && <Chip tone="accent">Kost {p.kost_type}</Chip>}
                  <Chip>{propertyTypeLabel(p.property_type)}</Chip>
                  <Chip>{purposeLabel(p.listing_purpose)}</Chip>
                  {p.is_instant_survey && (
                    <Chip tone="success" className="gap-1">
                      <Zap aria-hidden className="h-3 w-3" /> Siap Survei Hari Ini
                    </Chip>
                  )}
                </div>
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">{p.title}</h1>
                <p className="flex items-start gap-1.5 font-body text-body-md text-light-on-surface-variant">
                  <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {p.address_detail}
                </p>
                <p className="flex items-center gap-1 font-label text-label-md text-success">
                  <Verified aria-hidden className="h-4 w-4" /> Mitra Terverifikasi · Skor Kualitas {p.quality_score}/100
                </p>
              </div>

              {/* Unit types */}
              {p.units.length > 0 && (
                <section aria-labelledby="judul-tipe" className="rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg">
                  <h2 id="judul-tipe" className="font-title text-title-lg text-light-primary">
                    {p.property_type === "kost" ? "Pilihan Tipe Kamar" : "Pilihan Tipe Unit"}
                  </h2>
                  <UnitTabs units={p.units} />
                </section>
              )}

              {/* Room dimensions — mandated for all categories per handoff §3.1 */}
              {p.room_dimensions.length > 0 && (
                <section aria-labelledby="judul-dimensi" className="rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg">
                  <h2 id="judul-dimensi" className="font-title text-title-lg text-light-primary">Ukuran Ruangan</h2>
                  <div className="mt-gutter-md overflow-x-auto">
                    <table className="w-full min-w-[420px] text-left">
                      <thead>
                        <tr className="border-b border-light-outline-variant">
                          <th className="py-gutter-sm pr-gutter-md font-label text-label-md text-light-on-surface-variant">Ruangan</th>
                          <th className="py-gutter-sm font-label text-label-md text-light-on-surface-variant">Dimensi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {p.room_dimensions.map((d) => (
                          <tr key={`${d.room_type}-${d.room_label}`} className="border-b border-light-outline-variant/60 last:border-0">
                            <td className="py-gutter-sm pr-gutter-md font-body text-body-md text-light-on-surface">{d.room_label}</td>
                            <td className="py-gutter-sm font-body text-body-md tabular-nums text-light-on-surface-variant">{d.dimension_label}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Description & facilities */}
              <section aria-labelledby="judul-deskripsi" className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg">
                <h2 id="judul-deskripsi" className="font-title text-title-lg text-light-primary">Deskripsi &amp; Fasilitas</h2>
                <p className="font-body text-body-lg leading-relaxed text-light-on-surface-variant">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.facilities.map((f) => (
                    <Chip key={f} tone="neutral">{f}</Chip>
                  ))}
                </div>
                <dl className="grid grid-cols-2 gap-gutter-sm sm:grid-cols-4">
                  {[
                    { k: "Kamar Tidur", v: `${p.bedrooms}` },
                    { k: "Kamar Mandi", v: `${p.bathrooms}` },
                    { k: "Luas Tanah", v: p.land_area_m2 ? `${p.land_area_m2} m²` : "—" },
                    { k: "Luas Bangunan", v: p.building_area_m2 ? `${p.building_area_m2} m²` : "—" },
                  ].map((row) => (
                    <div key={row.k} className="flex flex-col rounded-md bg-light-surface-container-low p-gutter-sm">
                      <dt className="font-label text-label-sm text-light-on-surface-variant">{row.k}</dt>
                      <dd className="font-headline text-title-md tabular-nums text-light-primary">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>

            {/* Sticky sidebar */}
            <aside className="lg:col-span-4">
              <div className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm lg:sticky lg:top-24">
                <div className="flex flex-col">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {p.price_period === "sekali_beli" ? "Harga" : "Mulai"}
                  </span>
                  <p className="font-headline text-headline-md tabular-nums text-light-primary">
                    {formatRupiah(p.price_idr)}
                    {p.price_period !== "sekali_beli" && (
                      <span className="font-body text-body-md font-normal text-light-on-surface-variant">/{pricePeriodLabel(p.price_period)}</span>
                    )}
                  </p>
                  {p.deposit_idr > 0 && (
                    <span className="font-body text-body-sm text-light-on-surface-variant">Deposit {formatRupiah(p.deposit_idr)}</span>
                  )}
                </div>

                <div className="flex items-center gap-gutter-sm rounded-md bg-light-surface-container-low p-gutter-md">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-light-primary font-headline text-label-lg text-light-on-primary">
                    {partner.initials}
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-title text-title-md text-light-primary">{partner.name}</span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">{partner.role} · {partner.city}</span>
                  </div>
                </div>

                {p.survey_slots.length > 0 && (
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="flex items-center gap-1 font-label text-label-md text-light-primary">
                      <CalendarCheck aria-hidden className="h-4 w-4 text-accent" /> Jadwal Survei Tersedia
                    </span>
                    {p.survey_slots.map((s) => (
                      <div key={`${s.available_date}-${s.slot_window}`} className="flex items-center justify-between rounded-md border border-light-outline-variant px-gutter-sm py-2">
                        <span className="font-body text-body-md text-light-on-surface">{s.available_date}</span>
                        <span className="font-label text-label-md text-accent">{s.slot_window}</span>
                      </div>
                    ))}
                  </div>
                )}

                <a
                  href={`https://wa.me/6285150531024?text=${encodeURIComponent(`Halo, saya tertarik dengan ${p.title} (${p.city}) di KawanHuni. Mohon info jadwal survei.`)}`}
                  className="inline-flex items-center justify-center rounded-md bg-light-primary px-gutter-lg py-3 font-label text-label-lg text-light-on-primary hover:bg-light-secondary"
                >
                  Hubungi Mitra via WhatsApp
                </a>
                <FavoriteButton propertyId={p.id} variant="inline" />
                <a
                  href={`https://wa.me/6285150531024?text=${encodeURIComponent(`Halo, saya ingin menjadwalkan booking fee untuk ${p.title}.`)}`}
                  className="inline-flex items-center justify-center rounded-md border border-light-primary px-gutter-lg py-2.5 font-label text-label-md text-light-primary hover:bg-light-surface-container-low"
                >
                  Booking Fee &amp; Kwitansi Digital
                </a>
                <p className="text-center font-body text-body-sm text-light-on-surface-variant">
                  Transaksi diamankan escrow KawanHuni · Nomor kwitansi resmi INV-KH
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
