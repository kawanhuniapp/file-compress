import Image from "next/image";
import Link from "next/link";
import { MitraNav } from "@/components/mitra-nav";
import { Footer } from "@/components/footer";
import { getPartner } from "@/lib/partners";

/**
 * Partner portal shell — navy sidebar (≥ lg) per the dashboard_pemilik_properti
 * design, horizontal nav on mobile. DEMO CONTEXT until Phase 3 partner auth:
 * renders Ibu Rahmawati's partner identity, clearly labeled (never fake auth).
 */
const DEMO_PARTNER_ID = "11111111-1111-4111-8111-111111111101";

export default function MitraLayout({ children }: { children: React.ReactNode }) {
  const partner = getPartner(DEMO_PARTNER_ID);
  return (
    <main className="flex min-h-screen">
      {/* Sidebar — deep navy per design (desktop only) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-light-primary text-light-on-primary lg:flex">
        <div className="flex items-center gap-gutter-sm border-b border-light-on-primary/10 px-gutter-lg py-gutter-md">
          <Image src="/logo.jpg" alt="Logo KawanHuni" width={32} height={32} className="h-8 w-8 rounded" />
          <span className="font-display text-title-md">KawanHuni Mitra</span>
        </div>
        <MitraNav variant="sidebar" />
        <div className="border-t border-light-on-primary/10 px-gutter-lg py-gutter-md">
          <Link href="/mitra/profil" className="flex items-center gap-gutter-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-headline text-label-lg text-on-accent">
              {partner.initials}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate font-title text-title-md">{partner.name}</span>
              <span className="font-body text-body-sm text-light-on-primary/70">{partner.role}</span>
            </span>
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-light-outline-variant bg-light-surface">
          <div className="flex items-center justify-between px-page-margin py-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <Image src="/logo.jpg" alt="Logo KawanHuni" width={28} height={28} className="h-7 w-7 rounded lg:hidden" />
              <h1 className="font-headline text-title-lg text-light-primary">Dashboard Pemilik Properti</h1>
            </div>
            <a href="/cari-properti" className="font-label text-label-md text-light-primary hover:text-accent">Lihat Situs Publik</a>
          </div>
          <MitraNav variant="mobile" />
        </header>

        <div className="flex flex-col gap-gutter-lg px-page-margin py-gutter-lg">
          <div role="status" className="rounded-md bg-accent-container px-gutter-md py-gutter-sm font-body text-body-md text-on-accent-container">
            Mode demo — menampilkan data mitra <strong>{partner.name}</strong> ({partner.city}). Sesi login mitra sungguhan aktif setelah
            integrasi autentikasi mitra (fase berikutnya, lihat docs/IMPLEMENTATION_PROGRESS.md).
          </div>
          {children}
        </div>
        <div className="mt-auto"><Footer /></div>
      </div>
    </main>
  );
}
