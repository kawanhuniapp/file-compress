import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, Home, TrendingUp, Users, Plus, LayoutDashboard, Image as ImageIcon, CalendarDays, Receipt, Settings } from "lucide-react";
import { Footer } from "@/components/footer";
import { Chip } from "@/components/ui";
import { formatRupiah, getListings } from "@/lib/data/listings";
import { getPartner } from "@/lib/partners";

export const metadata: Metadata = { title: "Dashboard Mitra" };
export const dynamic = "force-static";

/**
 * Partner dashboard shell (Phase 4 slice of dashboard_pemilik_properti design).
 * DEMO CONTEXT: renders Ibu Rahmawati's partner data until Phase 3 auth
 * connects real sessions — clearly labeled below, no fake auth.
 */
const DEMO_PARTNER_ID = "11111111-1111-4111-8111-111111111101";

const NAV = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/mitra/dashboard", active: true },
  { label: "Properti Saya", icon: Building2, href: "/mitra/dashboard" },
  { label: "Manajemen Foto", icon: ImageIcon, href: "/mitra/dashboard" },
  { label: "Prospek & Survei", icon: CalendarDays, href: "/mitra/dashboard" },
  { label: "Booking & Tagihan", icon: Receipt, href: "/mitra/dashboard" },
  { label: "Pengaturan", icon: Settings, href: "/mitra/dashboard" },
];

export default async function MitraDashboardPage() {
  const all = await getListings();
  const partner = getPartner(DEMO_PARTNER_ID);
  // Until Phase 3, filter by the demo partner (Ibu Rahmawati owns both Palu kosts)
  const mine = all.filter((p) => p.slug.includes("palu") || p.slug.includes("tadulako"));

  const stats = [
    { label: "Listing Aktif", value: String(mine.length), icon: Building2 },
    { label: "Kamar Tersedia", value: String(mine.reduce((a, p) => a + (p.bedrooms > 0 ? 1 : 0), 0)), icon: Home },
    { label: "Prospek Bulan Ini", value: "12", icon: Users },
    { label: "Potensi Pendapatan", value: formatRupiah(mine.reduce((a, p) => a + p.price_idr, 0)), icon: TrendingUp },
  ];

  return (
    <>
      <main className="flex min-h-screen">
        {/* Sidebar — deep navy per design */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-light-primary text-light-on-primary lg:flex">
          <div className="flex items-center gap-gutter-sm border-b border-light-on-primary/10 px-gutter-lg py-gutter-md">
            <Image src="/logo.jpg" alt="Logo KawanHuni" width={32} height={32} className="h-8 w-8 rounded" />
            <span className="font-display text-title-md">KawanHuni Mitra</span>
          </div>
          <nav className="flex flex-1 flex-col gap-1 px-gutter-sm py-gutter-md" aria-label="Navigasi Mitra">
            {NAV.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                className={`flex items-center gap-gutter-sm rounded-md px-gutter-md py-2.5 font-label text-label-lg ${
                  n.active ? "bg-accent text-on-accent" : "text-light-on-primary/80 hover:bg-light-secondary"
                }`}
              >
                <n.icon aria-hidden className="h-4 w-4" /> {n.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-light-on-primary/10 px-gutter-lg py-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-headline text-label-lg text-on-accent">
                {partner.initials}
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md">{partner.name}</span>
                <span className="font-body text-body-sm text-light-on-primary/70">{partner.role}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-light-outline-variant bg-light-surface">
            <div className="flex items-center justify-between px-gutter-lg py-gutter-md">
              <h1 className="font-headline text-title-lg text-light-primary">Dashboard Pemilik Properti</h1>
              <a href="/cari-properti" className="font-label text-label-md text-light-primary hover:text-accent">Lihat Situs Publik</a>
            </div>
          </header>

          <div className="flex flex-col gap-gutter-lg px-gutter-lg py-gutter-lg">
            {/* Demo context banner — honest labeling until Phase 3 auth */}
            <div role="status" className="rounded-md bg-accent-container px-gutter-md py-gutter-sm font-body text-body-md text-on-accent-container">
              Mode demo — menampilkan data mitra <strong>{partner.name}</strong> ({partner.city}). Sesi login mitra sungguhan aktif setelah integrasi autentikasi Supabase (Phase 3, lihat IMPLEMENTATION_PROGRESS.md).
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-gutter-md lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1 rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface-variant">{s.label}</span>
                    <s.icon aria-hidden className="h-4 w-4 text-accent" />
                  </div>
                  <span className="font-headline text-headline-md tabular-nums text-light-primary">{s.value}</span>
                </div>
              ))}
            </div>

            {/* Properties table */}
            <section aria-labelledby="judul-properti" className="rounded-lg border border-light-outline-variant bg-light-surface shadow-sm">
              <div className="flex items-center justify-between border-b border-light-outline-variant px-gutter-lg py-gutter-md">
                <h2 id="judul-properti" className="font-title text-title-lg text-light-primary">Properti Saya</h2>
                <button className="inline-flex items-center gap-1 rounded-md bg-light-primary px-gutter-md py-2 font-label text-label-md text-light-on-primary hover:bg-light-secondary" disabled>
                  <Plus aria-hidden className="h-4 w-4" /> Tambah Properti
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                      {["Properti", "Lokasi", "Harga", "Status", "Skor"].map((h) => (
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
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">{p.city}</td>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md tabular-nums text-light-on-surface">{formatRupiah(p.price_idr)}/{p.price_period}</td>
                        <td className="px-gutter-md py-gutter-sm">
                          <Chip tone="success">Aktif</Chip>
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md tabular-nums text-light-on-surface-variant">{p.quality_score}/100</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
          <div className="mt-auto"><Footer /></div>
        </div>
      </main>
    </>
  );
}
