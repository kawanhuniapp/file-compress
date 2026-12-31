import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ImagePlus, Star } from "lucide-react";
import { Chip } from "@/components/ui";
import { getPartnerProperties } from "@/lib/data/listings";

export const metadata: Metadata = { title: "Manajemen Foto — Mitra KawanHuni" };
export const dynamic = "force-dynamic";

const DEMO_PARTNER_ID = "11111111-1111-4111-8111-111111111101";
/** Paket Reguler: 10 foto per properti. */
const PHOTO_QUOTA = 10;

export default async function MitraFotoPage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  const { slug } = await searchParams;
  const mine = await getPartnerProperties(DEMO_PARTNER_ID);
  const active = mine.find((p) => p.slug === slug) ?? mine[0];

  if (!active) {
    return (
      <p className="font-body text-body-lg text-light-on-surface-variant">
        Belum ada properti. Tambahkan properti pertama Anda di{" "}
        <Link href="/mitra/properti" className="text-light-primary underline underline-offset-2 hover:text-accent">Properti Saya</Link>.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Pemilih properti */}
      <nav aria-label="Pilih properti" className="flex flex-wrap gap-gutter-sm">
        {mine.map((p) => (
          <Link
            key={p.slug}
            href={`/mitra/foto?slug=${p.slug}`}
            aria-current={p.slug === active.slug ? "page" : undefined}
            className={`rounded-full px-gutter-md py-1.5 font-label text-label-md ${
              p.slug === active.slug
                ? "bg-light-primary text-light-on-primary"
                : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary"
            }`}
          >
            {p.title}
          </Link>
        ))}
      </nav>

      {/* Header + kuota foto */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-title text-title-lg text-light-primary">{active.title}</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {active.media.length} dari {PHOTO_QUOTA} foto terpakai — Paket Reguler
          </p>
        </div>
        <div className="h-2 w-40 overflow-hidden rounded-full bg-light-surface-container-high" role="progressbar" aria-valuenow={active.media.length} aria-valuemin={0} aria-valuemax={PHOTO_QUOTA} aria-label="Kuota foto terpakai">
          <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(100, (active.media.length / PHOTO_QUOTA) * 100)}%` }} />
        </div>
      </div>

      {/* Grid foto */}
      <ul className="grid grid-cols-2 gap-gutter-md sm:grid-cols-3 lg:grid-cols-4">
        {active.media.map((m, i) => (
          <li key={m.cdn_url} className="relative overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface shadow-sm">
            <Image src={m.cdn_url} alt={`Foto ${i + 1} — ${active.title}`} width={480} height={360} className="aspect-4/3 w-full object-cover" />
            {m.is_primary ? (
              <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-light-primary/90 px-gutter-sm py-0.5 font-label text-label-sm text-light-on-primary">
                <Star aria-hidden className="h-3 w-3 text-accent" /> Sampul Utama
              </span>
            ) : null}
            <span className="absolute bottom-2 right-2 rounded-full bg-light-surface/90 px-gutter-sm py-0.5 font-label text-label-sm text-light-on-surface-variant">
              #{i + 1}
            </span>
          </li>
        ))}
      </ul>

      {/* Unggah — honest: R2 belum dikonfigurasi */}
      <section aria-labelledby="judul-unggah" className="rounded-lg border-2 border-dashed border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <ImagePlus aria-hidden className="h-5 w-5 text-accent" />
          <h2 id="judul-unggah" className="font-title text-title-lg text-light-primary">Unggah / Atur Foto</h2>
        </div>
        <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant">
          Penyimpanan media mandiri belum aktif — unggahan foto mitra membutuhkan konfigurasi Cloudflare R2
          (lihat <span className="font-medium">docs/ENVIRONMENT_SETUP.md</span>). Sampai itu aktif, perubahan foto
          (unggah, hapus, tukar sampul) dibantu langsung tim KawanHuni.
        </p>
        <div className="mt-gutter-md flex flex-wrap gap-gutter-md">
          <a href="https://wa.me/6285150531024?text=Halo%2C%20saya%20ingin%20mengatur%20foto%20properti%20saya%20di%20KawanHuni." className="inline-flex items-center justify-center rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-secondary">
            Minta Bantuan Atur Foto
          </a>
          <Link href={`/detail-properti/${active.slug}`} className="inline-flex items-center justify-center rounded-md border border-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-primary hover:bg-light-surface-container-low">
            Pratinjau Halaman Publik
          </Link>
        </div>
        <p className="mt-gutter-md font-body text-body-sm text-light-on-surface-variant">
          Tips: foto pertama (ditandai <strong>Sampul Utama</strong>) tampil di hasil pencarian — gunakan foto eksterior terbaik Anda.
        </p>
      </section>
    </div>
  );
}
