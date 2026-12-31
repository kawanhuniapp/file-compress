import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight, BadgeCheck, CalendarCheck, ReceiptText, ShieldCheck, ChevronRight } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { PropertyCard } from "@/components/property-card";
import { ButtonPrimary, Chip, SectionHeading } from "@/components/ui";
import { getFeaturedListings, getListings } from "@/lib/data/listings";

export const dynamic = "force-static";

const PROVINCES = [
  { name: "Sulawesi Selatan", code: "sulsel", city: "Makassar" },
  { name: "Sulawesi Utara", code: "sulut", city: "Manado" },
  { name: "Sulawesi Tengah", code: "sulteng", city: "Palu" },
  { name: "Sulawesi Tenggara", code: "sultra", city: "Kendari" },
  { name: "Gorontalo", code: "gorontalo", city: "Gorontalo" },
  { name: "Sulawesi Barat", code: "sulbar", city: "Mamuju" },
];

const CATEGORIES = [
  { label: "Kost & Kontrakan", href: "/cari-properti?tipe=kost" },
  { label: "Rumah & Cluster", href: "/cari-properti?tipe=rumah" },
  { label: "Ruko & Komersial", href: "/cari-properti?tipe=ruko" },
  { label: "Vila & Akomodasi", href: "/cari-properti?tipe=villa" },
];

const ECOSYSTEM: { group: string; items: string[] }[] = [
  { group: "Transaksi & Pembayaran", items: ["Flash Sale & Promo Developer", "Pembayaran Otomatis (VA & QRIS)", "Escrow / Rekening Bersama", "Pusat Mediasi & Sengketa", "Patungan Sewa & Sekamar", "Bundel Promo Masuk Kilat"] },
  { group: "Hunian & Kost Pintar", items: ["Kalender Sewa Harian & Villa", "Meteran Listrik & Air Kost", "Smart Lock & Kontrol IoT", "Wajib Lapor RT/RW Otomatis", "Survei Instan Hari Ini", "Penawaran Unit di Chat"] },
  { group: "Riset & Perencanaan", items: ["Info Zonasi & Rawan Banjir", "Tren Harga Pasar Sulawesi", "Perencana Anggaran Masuk", "Kalkulator Renovasi & Pindahan", "Kalkulator KPR & Pajak Akad", "Rekomendasi Untuk Anda"] },
  { group: "Legalitas & Ekstra", items: ["Pengingat PBB & Legalitas", "Verifikasi Identitas (e-KYC)", "Cek Legalitas Sertifikat", "Titip Cari Properti", "Poin Loyalitas & Voucher", "Escrow untuk Jual-Beli"] },
];

const FAQ = [
  { q: "Apa itu KawanHuni?", a: "KawanHuni adalah platform ekosistem properti yang menghubungkan pencari hunian dengan pemilik, agen, tim sales, pengelola akomodasi, dan pengembang di seluruh Pulau Sulawesi." },
  { q: "Apakah seluruh listing di KawanHuni terverifikasi?", a: "Ya. Setiap mitra melewati verifikasi dokumen legalitas (KTP, NIB, SHM/SHGB, dan izin usaha) sebelum listingnya tayang, dan kurator melakukan moderasi ulang secara berkala." },
  { q: "Bagaimana cara menjadwalkan survei properti?", a: "Buka detail properti, pilih jadwal survei yang tersedia, lalu konfirmasi. Mitra akan menghubungi Anda via WhatsApp resmi untuk detail lanjutan." },
  { q: "Apakah ada biaya komisi untuk mitra?", a: "Tidak ada komisi transaksi. Mitra cukup berlangganan paket bulanan — Gratis, Reguler Rp10.000, Plus Rp25.000, atau Goldplus Rp30.000." },
];

export default async function LandingPage() {
  const [featured, all] = await Promise.all([getFeaturedListings(6), getListings()]);
  const instantCount = all.filter((p) => p.is_instant_survey).length;

  return (
    <>
      <PublicHeader active="beranda" />
      <main className="flex flex-1 flex-col">
        {/* Hero Search */}
        <section id="beranda" className="border-b border-light-outline-variant py-section">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-page-margin">
            <div className="grid items-center gap-gutter-xl md:grid-cols-12">
              <div className="flex flex-col gap-gutter-md md:col-span-7">
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
                  Cari Properti di Sulawesi?
                </h1>
                <p className="max-w-prose font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Temukan kost, rumah, perumahan, hingga ruko terverifikasi dan terhubung langsung dengan mitra resmi KawanHuni.
                </p>
                <form action="/cari-properti" method="get" className="flex max-w-xl items-center gap-gutter-xs rounded-lg border border-light-outline-variant bg-light-surface p-1.5 shadow-sm">
                  <div className="relative flex flex-1 items-center">
                    <Search aria-hidden className="absolute left-3.5 h-4 w-4 text-light-on-surface-variant" />
                    <input
                      name="q"
                      type="search"
                      aria-label="Cari lokasi, nama area, atau jenis properti"
                      placeholder="Ketik nama kota, area, atau jenis properti..."
                      className="w-full rounded-md border-0 bg-transparent py-2.5 pl-10 pr-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant"
                    />
                  </div>
                  <ButtonPrimary type="submit" className="shrink-0">Cari</ButtonPrimary>
                </form>
                <div className="flex flex-wrap items-center gap-2 pt-1" aria-label="Akses Cepat">
                  <Chip tone="accent">{instantCount} Properti Siap Survei Hari Ini</Chip>
                  <Link href="/cari-properti?tipe=kost" className="font-label text-label-md text-light-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Kost</Link>
                  <Link href="/cari-properti?tipe=rumah" className="font-label text-label-md text-light-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Rumah &amp; Cluster</Link>
                  <Link href="/cari-properti?tipe=ruko" className="font-label text-label-md text-light-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Ruko</Link>
                  <Link href="/cari-properti?tipe=villa" className="font-label text-label-md text-light-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Vila</Link>
                </div>
              </div>
              <div className="relative hidden aspect-[4/3] overflow-hidden rounded-lg md:col-span-5 md:block">
                <Image
                  src={featured[0]?.cover_url ?? "/logo.jpg"}
                  alt="Properti unggulan KawanHuni di Sulawesi"
                  fill
                  priority
                  sizes="40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trust pillars */}
        <section className="border-b border-light-outline-variant bg-light-surface-container-low py-section">
          <div className="mx-auto grid max-w-7xl gap-gutter-lg px-page-margin md:grid-cols-3">
            {[
              { icon: BadgeCheck, title: "Verifikasi Resmi", desc: "Dokumen legalitas mitra diperiksa: KTP, NIB, SHM/SHGB, dan izin usaha." },
              { icon: CalendarCheck, title: "Survei Terjadwal", desc: "Pilih jadwal survei yang tersedia dan konfirmasi langsung dengan mitra." },
              { icon: ReceiptText, title: "Booking & Kwitansi Digital", desc: "Booking fee dengan nomor referensi unik INV-KH dan kwitansi digital." },
            ].map((f) => (
              <div key={f.title} className="flex flex-col gap-gutter-sm rounded-md bg-light-surface p-gutter-lg shadow-sm">
                <f.icon aria-hidden className="h-7 w-7 text-accent" />
                <h3 className="font-title text-title-md text-light-primary">{f.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured properties */}
        <section className="py-section">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-page-margin">
            <div className="flex items-end justify-between">
              <SectionHeading eyebrow="Pilihan Terkurasi" title="Properti Pilihan" description="Listing terverifikasi dengan skor kualitas tertinggi bulan ini." />
              <Link href="/cari-properti" className="hidden items-center gap-1 font-label text-label-lg text-light-primary hover:text-accent md:inline-flex">
                Lihat Semua <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Provinces */}
        <section className="border-y border-light-outline-variant bg-light-surface-container-low py-section">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-page-margin">
            <SectionHeading center eyebrow="6 Provinsi" title="Jelajahi Berdasarkan Wilayah Sulawesi" />
            <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-3 lg:grid-cols-6">
              {PROVINCES.map((prov) => (
                <Link
                  key={prov.code}
                  href={`/cari-properti?provinsi=${encodeURIComponent(prov.name)}`}
                  className="flex flex-col items-center gap-1 rounded-md border border-light-outline-variant bg-light-surface p-gutter-md text-center transition-colors state-change:hover:border-accent"
                >
                  <span className="font-headline text-title-md text-light-primary">{prov.city}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{prov.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-section">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-page-margin">
            <SectionHeading title="Kategori Properti Populer" />
            <div className="grid grid-cols-2 gap-gutter-md lg:grid-cols-4">
              {CATEGORIES.map((c) => (
                <Link key={c.label} href={c.href} className="flex items-center justify-between rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg transition-colors state-change hover:border-accent">
                  <span className="font-title text-title-md text-light-primary">{c.label}</span>
                  <ChevronRight aria-hidden className="h-5 w-5 text-accent" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Ecosystem services */}
        <section id="ekosistem-layanan" className="border-t border-light-outline-variant bg-light-surface-container-low py-section">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-page-margin">
            <SectionHeading eyebrow="Ekosistem Terpadu" title="Layanan & Ekosistem Lengkap KawanHuni" description="Seluruh layanan berjalan 100% di dalam aplikasi — dari pencarian hingga akad." />
            <div className="grid gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
              {ECOSYSTEM.map((group) => (
                <div key={group.group} className="flex flex-col gap-gutter-sm rounded-md bg-light-surface p-gutter-lg shadow-sm">
                  <h3 className="font-title text-title-md text-light-primary">{group.group}</h3>
                  <ul className="flex flex-col gap-gutter-xs">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-1.5 font-body text-body-md text-light-on-surface-variant">
                        <ChevronRight aria-hidden className="h-3.5 w-3.5 shrink-0 text-accent" />
                        {item === "Kalkulator KPR & Pajak Akad" ? (
                          <Link href="/kalkulator-kpr" className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                            {item}
                          </Link>
                        ) : (
                          item
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner CTA + packages */}
        <section id="paket-mitra" className="py-section">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-gutter-lg px-page-margin text-center">
            <ShieldCheck aria-hidden className="h-10 w-10 text-accent" />
            <h2 className="font-headline text-headline-lg text-light-primary">Punya Properti atau Tim Pemasaran di Sulawesi?</h2>
            <p className="max-w-2xl font-body text-body-lg text-light-on-surface-variant">
              Pasarkan properti Anda tanpa potongan komisi transaksi — cukup paket langganan bulanan yang transparan.
            </p>
            <div className="grid w-full gap-gutter-md md:grid-cols-4">
              {[
                { name: "Gratis", price: "Rp 0", desc: "1 properti aktif • 5 foto", featured: false },
                { name: "Reguler", price: "Rp 10.000", desc: "3 properti aktif • 10 foto", featured: false },
                { name: "Plus", price: "Rp 25.000", desc: "10 properti aktif • 15 foto", featured: true },
                { name: "Goldplus", price: "Rp 30.000", desc: "25 properti aktif • 20 foto", featured: false },
              ].map((pkg) => (
                <div
                  key={pkg.name}
                  className={`flex flex-col gap-gutter-xs rounded-md border p-gutter-lg ${pkg.featured ? "border-accent bg-accent-container" : "border-light-outline-variant bg-light-surface"}`}
                >
                  <h3 className="font-headline text-title-lg text-light-primary">{pkg.name}</h3>
                  <p className="font-headline text-headline-md tabular-nums text-light-primary">{pkg.price}<span className="font-body text-body-md font-normal text-light-on-surface-variant">/bulan</span></p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{pkg.desc}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-gutter-md">
              <ButtonPrimary href="/mitra/dashboard">Lihat Dashboard Mitra (Demo)</ButtonPrimary>
              <a href="https://wa.me/6285150531024?text=Halo%2C%20saya%20ingin%20mendaftar%20sebagai%20mitra%20KawanHuni." className="inline-flex items-center justify-center rounded-md border border-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-primary hover:bg-light-surface-container-low">
                Daftar Mitra via WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-light-outline-variant bg-light-surface-container-low py-section">
          <div className="mx-auto flex max-w-3xl flex-col gap-gutter-md px-page-margin">
            <SectionHeading center eyebrow="Bantuan" title="Pertanyaan yang Sering Diajukan" />
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-md">
                <summary className="cursor-pointer font-title text-title-md text-light-primary">{f.q}</summary>
                <p className="pt-gutter-sm font-body text-body-md text-light-on-surface-variant">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="tentang" className="py-section">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-md px-page-margin text-center">
            <SectionHeading center title="Ekosistem Properti yang Transparan" description="KawanHuni menghubungkan pencari properti dengan pemilik kost, agen properti, tim sales, pengelola akomodasi, dan pengembang perumahan di seluruh Sulawesi — dengan verifikasi resmi di setiap langkah." />
            <a href="https://wa.me/6285150531024" className="font-label text-label-lg text-light-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              Hubungi Pusat Bantuan — 0851-5053-1024
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
