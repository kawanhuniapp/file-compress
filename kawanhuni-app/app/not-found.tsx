import Link from "next/link";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <>
      <PublicHeader />
      <main className="flex flex-1 flex-col items-center justify-center gap-gutter-md px-page-margin py-section text-center">
        <span className="font-display text-display-lg tabular-nums text-light-primary">404</span>
        <h1 className="font-headline text-headline-md text-light-primary">Halaman Tidak Ditemukan</h1>
        <p className="max-w-md font-body text-body-lg text-light-on-surface-variant">
          Halaman yang Anda cari tidak tersedia atau sudah dipindahkan. Mari kembali mencari properti.
        </p>
        <div className="flex gap-gutter-md">
          <Link href="/" className="rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-secondary">
            Ke Beranda
          </Link>
          <Link href="/cari-properti" className="rounded-md border border-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-primary hover:bg-light-surface-container-low">
            Cari Properti
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
