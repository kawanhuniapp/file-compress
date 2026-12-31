import type { Metadata } from "next";
import { WifiOff } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = { title: "Anda Sedang Offline" };
export const dynamic = "force-static";

/** Offline fallback served by the service worker when navigation fails. */
export default function OfflinePage() {
  return (
    <>
      <PublicHeader />
      <main className="flex flex-1 items-center justify-center bg-light-surface-container-low px-page-margin py-section">
        <div className="flex max-w-md flex-col items-center gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-xl text-center shadow-sm">
          <WifiOff aria-hidden className="h-12 w-12 text-accent" />
          <h1 className="font-headline text-headline-md text-light-primary">Anda Sedang Offline</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Koneksi internet terputus. Halaman yang pernah Anda buka tetap tersedia dari cache;
            konten lain akan dimuat kembali saat koneksi kembali.
          </p>
          <a
            href="/"
            className="rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-secondary"
          >
            Coba Muat Ulang
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
