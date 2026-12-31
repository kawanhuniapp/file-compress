import type { Metadata } from "next";
import { CheckCircle2, FileText, Lock, ShieldCheck } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Kebijakan Privasi & Pelindungan Data (UU PDP)",
  description:
    "Komitmen KawanHuni terhadap pelindungan data pribadi sesuai UU No. 27/2022 — kendali persetujuan dan hak subjek data.",
};
export const dynamic = "force-static";

const COMMITMENTS = [
  {
    icon: Lock,
    title: "Persetujuan yang Jelas",
    body: "Setiap pemrosesan data pribadi meminta persetujuan Anda secara eksplisit. Anda dapat menarik persetujuan kapan saja.",
  },
  {
    icon: CheckCircle2,
    title: "Hak Subjek Data",
    body: "Anda berhak mengakses, memperbaiki, mengunduh salinan, dan meminta penghapusan data pribadi Anda secara permanen.",
  },
  {
    icon: FileText,
    title: "Pencatatan Permintaan",
    body: "Permintaan penghapusan data dicatat. Tim DPO KawanHuni memproses maksimal 3×24 jam sesuai ketentuan UU PDP.",
  },
];

const CONTROLS = [
  {
    title: "Bagikan Profil ke Bank Mitra KPR",
    body: "Data profil hanya dibagikan saat Anda menekan tombol Ajukan KPR — tidak pernah sebelum itu.",
  },
  {
    title: "Masking Nomor WhatsApp pada Chat Mitra",
    body: "Nomor asli Anda disembunyikan hingga Anda menyetujui jadwal survei dengan mitra.",
  },
  {
    title: "Unduh Salinan Data Pribadi Saya",
    body: "Ajukan ekspor seluruh data pribadi Anda dalam format yang dapat dibaca mesin.",
  },
  {
    title: "Ajukan Penghapusan Data Permanen",
    body: "Permintaan penghapusan diproses tim DPO KawanHuni maksimal 3×24 jam sesuai UU PDP.",
  },
];

export default function KebijakanPrivasiPage() {
  return (
    <>
      <PublicHeader active="bantuan" />
      <main className="flex-1">
        <div className="mx-auto flex max-w-4xl flex-col gap-gutter-lg px-page-margin py-section">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-wide text-accent">Pusat Privasi</span>
            <h1 className="font-headline text-headline-lg text-light-primary">
              Pelindungan Data Pribadi (UU PDP)
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Kepatuhan terhadap Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.
            </p>
          </div>

          <section className="grid gap-gutter-lg md:grid-cols-3">
            {COMMITMENTS.map((c) => (
              <div
                key={c.title}
                className="flex flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm"
              >
                <c.icon aria-hidden className="h-6 w-6 text-accent" />
                <h2 className="font-title text-title-md text-light-primary">{c.title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{c.body}</p>
              </div>
            ))}
          </section>

          <section className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
            <h2 className="flex items-center gap-gutter-xs font-title text-title-lg text-light-primary">
              <ShieldCheck aria-hidden className="h-5 w-5 text-accent" /> Kendali Persetujuan &amp; Hak Anda
            </h2>
            <ul className="flex flex-col gap-gutter-md">
              {CONTROLS.map((c) => (
                <li key={c.title} className="flex flex-col gap-gutter-xs border-b border-light-outline-variant/60 pb-gutter-sm last:border-0 last:pb-0">
                  <span className="font-label text-label-lg text-light-primary">{c.title}</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">{c.body}</span>
                </li>
              ))}
            </ul>
            <p className="rounded-md bg-light-surface p-gutter-md font-body text-body-sm text-light-on-surface-variant">
              Catatan rilis: halaman ini adalah kebijakan &amp; komitmen privasi resmi KawanHuni. Panel kendali
              interaktif (unduh data, ajukan penghapusan) aktif bersama modul akun penuh; sampai saat itu
              permintaan data ditangani langsung oleh DPO melalui kawanhuni@gmail.com.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
