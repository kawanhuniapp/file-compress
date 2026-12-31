import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CalendarDays, Home, TrendingUp } from "lucide-react";
import { Chip } from "@/components/ui";
import { formatRupiah, getPartnerProperties } from "@/lib/data/listings";

export const metadata: Metadata = { title: "Dashboard Mitra" };
export const dynamic = "force-static";

/** Demo partner until Phase 3 partner auth (labeled in the shared mitra layout). */
const DEMO_PARTNER_ID = "11111111-1111-4111-8111-111111111101";
/** Paket Reguler quota (paket_mitra_kawanhuni design). */
const QUOTA = 3;

export default async function MitraDashboardPage() {
  const mine = await getPartnerProperties(DEMO_PARTNER_ID);
  const emptyRooms = mine.reduce((a, p) => a + p.units.reduce((b, u) => b + u.available_units, 0), 0);
  const surveySlots = mine.reduce((a, p) => a + p.survey_slots.length, 0);
  const potential = mine.reduce((a, p) => a + (p.units[0]?.monthly_price_idr ?? p.price_idr), 0);

  const stats = [
    { label: "Total Properti Aktif", value: `${mine.length} / ${QUOTA}`, sub: "Kuota Paket Reguler", icon: Building2, href: "/mitra/properti" },
    { label: "Kamar Tersedia", value: String(emptyRooms), sub: "Dari semua tipe kamar", icon: Home, href: "/mitra/properti" },
    { label: "Slot Survei Terbuka", value: String(surveySlots), sub: "Siap dipesan pencari", icon: CalendarDays, href: "/mitra/prospek" },
    { label: "Harga Mulai (Total)", value: formatRupiah(potential), sub: "Gabungan tipe terendah", icon: TrendingUp, href: "/mitra/properti" },
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-gutter-md lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="flex flex-col gap-1 rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">{s.label}</span>
              <s.icon aria-hidden className="h-4 w-4 text-accent" />
            </div>
            <span className="font-headline text-headline-md tabular-nums text-light-primary">{s.value}</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{s.sub}</span>
          </Link>
        ))}
      </div>

      <section aria-labelledby="judul-properti" className="rounded-lg border border-light-outline-variant bg-light-surface shadow-sm">
        <div className="flex items-center justify-between border-b border-light-outline-variant px-gutter-lg py-gutter-md">
          <h2 id="judul-properti" className="font-title text-title-lg text-light-primary">Properti Saya</h2>
          <Link href="/mitra/properti" className="font-label text-label-md text-light-primary hover:text-accent">Kelola Semua →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                {["Nama Properti", "Kategori", "Tipe Kamar / Ketersediaan", "Status", "Aksi"].map((h) => (
                  <th key={h} className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mine.map((p) => (
                <tr key={p.id} className="border-b border-light-outline-variant/60 last:border-0 hover:bg-light-surface-container-low">
                  <td className="px-gutter-md py-gutter-sm">
                    <Link href={`/detail-properti/${p.slug}`} className="font-body text-body-md text-light-primary hover:text-accent">{p.title}</Link>
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">
                    {p.kost_type ? `Kost ${p.kost_type}` : "Sewa"}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">
                    {p.units.length} Tipe Kamar • {p.units.reduce((a, u) => a + u.available_units, 0)} Kamar Kosong
                  </td>
                  <td className="px-gutter-md py-gutter-sm"><Chip tone="success">Terbit</Chip></td>
                  <td className="px-gutter-md py-gutter-sm">
                    <Link href={`/mitra/foto?slug=${p.slug}`} className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
                      Kelola Kamar &amp; Foto
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
