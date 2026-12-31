import Image from "next/image";
import Link from "next/link";

/** Public navigation header — port of the Stitch landing header. */
export function PublicHeader({ active }: { active?: string }) {
  const nav = [
    { label: "Beranda", href: "/", key: "beranda" },
    { label: "Cari Properti", href: "/cari-properti", key: "cari" },
    { label: "Tentang Kami", href: "/#tentang", key: "tentang" },
    { label: "Bantuan", href: "/#faq", key: "bantuan" },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-gutter-lg px-page-margin py-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label="KawanHuni Beranda">
          <Image src="/logo.jpg" alt="Logo KawanHuni" width={40} height={40} className="h-9 w-auto rounded object-contain" priority />
        </Link>
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-gutter-lg md:flex">
          {nav.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              className={
                active === n.key
                  ? "border-b-2 border-accent pb-0.5 font-label text-label-md text-light-primary"
                  : "font-body text-body-md text-light-on-surface hover:text-accent"
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-gutter-sm">
          <Link
            href="/masuk"
            className="rounded border border-light-primary px-gutter-md py-2 font-label text-label-md text-light-primary hover:bg-light-surface-container-low"
          >
            Masuk
          </Link>
          <a
            href="https://wa.me/6285150531024"
            className="hidden rounded bg-light-primary px-gutter-md py-2 font-label text-label-md text-light-on-primary hover:bg-light-secondary sm:inline-flex"
          >
            Hubungi Kami via WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
