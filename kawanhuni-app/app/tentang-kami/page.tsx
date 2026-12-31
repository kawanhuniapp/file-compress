import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tentang Kami & Kontak Resmi",
  description:
    "KawanHuni menghubungkan pencari hunian & mitra resmi di seluruh Sulawesi — kredibilitas, rekanan perbankan, dan kontak resmi kami.",
};
export const dynamic = "force-static";

const STATS = [
  { value: "12.400+", label: "Unit Kost & Rumah Terverifikasi" },
  { value: "1.850+", label: "Mitra Pemilik, Agen & Developer" },
  { value: "100%", label: "Dana Booking Dilindungi Escrow" },
  { value: "48", label: "Notaris/PPAT & Bank Rekanan" },
];

const BANKS = ["Bank BTN", "Bank Sulselbar", "Bank Mandiri", "BPN / PPAT Resmi"];

export default function TentangKamiPage() {
  return (
    <>
      <PublicHeader active="tentang" />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-light-primary text-light-on-primary">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-md px-page-margin py-section">
            <span className="font-label text-label-md uppercase tracking-wide text-accent">
              Ekosistem Properti Sulawesi
            </span>
            <h1 className="max-w-3xl font-headline text-headline-lg-mobile md:text-headline-lg">
              Menghubungkan Pencari Hunian &amp; Mitra Resmi di Seluruh Sulawesi
            </h1>
            <p className="max-w-3xl font-body text-body-lg text-light-on-primary/85">
              KawanHuni hadir untuk menyederhanakan proses pencarian kost, kontrakan, rumah KPR, hingga
              properti komersial di Sulawesi Selatan, Sulawesi Utara, Sulawesi Tengah, Sulawesi Tenggara,
              Gorontalo, dan Sulawesi Barat dengan verifikasi mitra yang transparan.
            </p>
          </div>
        </section>

        {/* Credibility stats */}
        <section className="mx-auto max-w-7xl px-page-margin py-section">
          <SectionHeading
            eyebrow="Kredibilitas KawanHuni"
            title="Kepercayaan Hunian & Transaksi yang Transparan"
            description="KawanHuni menghubungkan pencari hunian, pemilik kost, agen properti, developer, hingga notaris/PPAT dalam satu platform terverifikasi."
          />
          <div className="mt-gutter-lg grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col gap-gutter-xs rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm"
              >
                <span className="font-headline text-headline-lg tabular-nums text-light-primary">{s.value}</span>
                <span className="font-body text-body-md text-light-on-surface-variant">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Banking & legal partners */}
          <div className="mt-gutter-lg flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
            <h2 className="flex items-center gap-gutter-xs font-title text-title-lg text-light-primary">
              <Building2 aria-hidden className="h-5 w-5 text-accent" /> Rekanan Perbankan &amp; Legalitas
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Bekerja sama dengan bank penyalur KPR nasional &amp; daerah serta kantor PPAT resmi di seluruh Sulawesi.
            </p>
            <div className="flex flex-wrap gap-gutter-sm">
              {BANKS.map((b) => (
                <span
                  key={b}
                  className="rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-2 font-label text-label-md text-light-primary"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-light-surface-container-low">
          <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-page-margin py-section">
            <SectionHeading eyebrow="Kontak Resmi" title="Pusat Bantuan & Chat In-App" />
            <div className="grid gap-gutter-lg md:grid-cols-3">
              <div className="flex flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg">
                <span className="flex items-center gap-gutter-xs font-label text-label-md text-accent">
                  <MessageCircle aria-hidden className="h-4 w-4" /> WhatsApp Resmi
                </span>
                <a href="https://wa.me/6285150531024" className="font-headline text-title-lg text-light-primary hover:text-accent">
                  0851-5053-1024
                </a>
                <span className="flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant">
                  <Clock aria-hidden className="h-3.5 w-3.5" /> Aktif setiap hari 08.00 – 21.00 WITA
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg">
                <span className="flex items-center gap-gutter-xs font-label text-label-md text-accent">
                  <Mail aria-hidden className="h-4 w-4" /> Email Layanan &amp; Kemitraan
                </span>
                <a href="mailto:kawanhuni@gmail.com" className="font-headline text-title-lg text-light-primary hover:text-accent">
                  kawanhuni@gmail.com
                </a>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Respons resmi maksimal 1×24 jam kerja
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg">
                <span className="flex items-center gap-gutter-xs font-label text-label-md text-accent">
                  <MapPin aria-hidden className="h-4 w-4" /> Kantor Operasional
                </span>
                <address className="not-italic font-body text-body-md text-light-on-surface">
                  BTN Pengawu Permai Blok F1 No 15, Pengawu, Tatanga, Kota Palu
                </address>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Melayani 6 provinsi Pulau Sulawesi
                </span>
              </div>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Butuh bantuan cepat? Buka{" "}
              <Link href="/pusat-bantuan" className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
                Pusat Bantuan
              </Link>{" "}
              untuk FAQ dan panduan penggunaan platform.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
