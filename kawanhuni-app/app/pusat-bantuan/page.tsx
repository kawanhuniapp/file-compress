import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, LifeBuoy, Mail, MapPin, MessageCircle } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Pusat Bantuan & FAQ",
  description:
    "Temukan jawaban seputar pencarian properti, jadwal survei, booking fee, hingga pendaftaran mitra KawanHuni.",
};
export const dynamic = "force-static";

/** FAQ items — copy verbatim from the Stitch pusat_bantuan_faq screen + landing FAQ. */
const FAQS = [
  {
    q: "Bagaimana cara memastikan properti di KawanHuni aman dan asli?",
    a: "Setiap mitra berlabel Terverifikasi telah melewati pemeriksaan identitas KTP/NIB dan legalitas properti. Anda juga dapat menjadwalkan survei langsung sebelum melakukan transaksi.",
  },
  {
    q: "Apakah pendaftaran Mitra Pemilik & Agen dikenakan biaya?",
    a: "Tersedia Paket Mitra Gratis Rp0 untuk memulai publikasi listing pertama Anda, serta paket peningkatan sorotan opsional bagi agensi dan developer.",
  },
  {
    q: "Bagaimana jika saya mengalami kendala verifikasi OTP atau pembayaran?",
    a: "Hubungi tim Pusat Bantuan resmi KawanHuni melalui Chat In-App atau telepon 0851-5053-1024 setiap hari pukul 08.00–21.00 WITA.",
  },
  {
    q: "Bagaimana cara menjadwalkan survei properti?",
    a: "Buka halaman detail properti, pilih jadwal survei yang tersedia pada kartu di sisi kanan, lalu hubungi mitra melalui WhatsApp resmi untuk konfirmasi. Properti berlabel Siap Survei bisa dikunjungi hari itu juga.",
  },
  {
    q: "Apakah dana booking saya aman?",
    a: "Ya. Dana booking dilindungi mekanisme escrow (rekening bersama) KawanHuni dan Anda menerima kwitansi digital dengan nomor resmi INV-KH setelah pembayaran terverifikasi.",
  },
  {
    q: "Provinsi mana saja yang dilayani KawanHuni?",
    a: "KawanHuni melayani seluruh 6 provinsi di Pulau Sulawesi: Sulawesi Selatan, Sulawesi Utara, Sulawesi Tengah, Sulawesi Tenggara, Gorontalo, dan Sulawesi Barat.",
  },
];

export default function PusatBantuanPage() {
  return (
    <>
      <PublicHeader active="bantuan" />
      <main className="flex-1">
        <div className="mx-auto flex max-w-4xl flex-col gap-gutter-lg px-page-margin py-section">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-wide text-accent">Pusat Bantuan</span>
            <h1 className="font-headline text-headline-lg text-light-primary">Pusat Bantuan &amp; FAQ KawanHuni</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Temukan jawaban seputar pencarian properti, jadwal survei, booking fee, hingga pendaftaran mitra.
            </p>
          </div>

          {/* Contact card */}
          <div className="grid gap-gutter-lg rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm sm:grid-cols-3">
            <div className="flex items-center gap-gutter-sm">
              <LifeBuoy aria-hidden className="h-8 w-8 text-accent" />
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">Pusat Bantuan &amp; Chat In-App</span>
                <a href="https://wa.me/6285150531024" className="font-headline text-title-md text-light-primary hover:text-accent">
                  0851-5053-1024
                </a>
              </div>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Mail aria-hidden className="h-8 w-8 text-accent" />
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">Email Resmi</span>
                <a href="mailto:kawanhuni@gmail.com" className="font-headline text-title-md text-light-primary hover:text-accent">
                  kawanhuni@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <MapPin aria-hidden className="h-8 w-8 text-accent" />
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">Kantor</span>
                <span className="font-body text-body-sm text-light-on-surface">
                  BTN Pengawu Permai Blok F1 No 15, Palu
                </span>
              </div>
            </div>
          </div>

          {/* FAQ accordion — native details/summary for zero-JS static page */}
          <section aria-label="Pertanyaan yang sering diajukan" className="flex flex-col gap-gutter-sm">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md font-title text-title-md text-light-primary [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                  />
                </summary>
                <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant">{f.a}</p>
              </details>
            ))}
          </section>

          <p className="font-body text-body-md text-light-on-surface-variant">
            Masih butuh bantuan? Hubungi{" "}
            <a href="https://wa.me/6285150531024" className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
              <MessageCircle aria-hidden className="mr-1 inline h-4 w-4" />
              WhatsApp Resmi KawanHuni
            </a>{" "}
            — aktif setiap hari 08.00–21.00 WITA. Baca juga{" "}
            <Link href="/kebijakan-privasi" className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
              Kebijakan Privasi &amp; UU PDP
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
