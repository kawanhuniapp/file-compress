import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, ExternalLink, Plus } from "lucide-react";
import { Chip } from "@/components/ui";
import { formatRupiah, getPartnerProperties, propertyTypeLabel } from "@/lib/data/listings";

export const metadata: Metadata = { title: "Properti Saya — Mitra KawanHuni" };
export const dynamic = "force-static";

const DEMO_PARTNER_ID = "11111111-1111-4111-8111-111111111101";
/** Paket Reguler (paket_mitra_kawanhuni): 3 properti aktif, 10 foto per properti. */
const QUOTA = 3;
const WA_ONBOARD = "https://wa.me/6285150531024?text=Halo%2C%20saya%20ingin%20mendaftar%20properti%20baru%20sebagai%20mitra%20KawanHuni.";

export default async function MitraPropertiPage() {
  const mine = await getPartnerProperties(DEMO_PARTNER_ID);
  const quotaLeft = QUOTA - mine.length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Kuota */}
      <section aria-labelledby="judul-kuota" className="rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 id="judul-kuota" className="font-title text-title-lg text-light-primary">Kuota Properti Aktif</h2>
          <Chip tone="accent">Paket Reguler</Chip>
        </div>
        <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
          {mine.length} dari {QUOTA} properti aktif digunakan{quotaLeft > 0 ? ` — sisa ${quotaLeft} slot.` : " — kuota penuh, naikkan paket untuk menambah."}
        </p>
        <div className="mt-gutter-sm h-2 w-full overflow-hidden rounded-full bg-light-surface-container-high" role="progressbar" aria-valuenow={mine.length} aria-valuemin={0} aria-valuemax={QUOTA} aria-label="Kuota properti terpakai">
          <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(100, (mine.length / QUOTA) * 100)}%` }} />
        </div>
      </section>

      {/* Daftar properti */}
      <section aria-labelledby="judul-daftar" className="flex flex-col gap-gutter-md">
        <h2 id="judul-daftar" className="font-title text-title-lg text-light-primary">Daftar Properti</h2>
        {mine.map((p) => {
          const cover = p.media.find((m) => m.is_primary)?.cdn_url ?? p.media[0]?.cdn_url;
          const kosong = p.units.reduce((a, u) => a + u.available_units, 0);
          return (
            <article key={p.id} className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md shadow-sm sm:flex-row">
              {cover ? (
                <Image src={cover} alt={p.title} width={160} height={120} className="aspect-4/3 w-full rounded-md object-cover sm:w-40" />
              ) : null}
              <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <h3 className="font-headline text-title-md text-light-primary">{p.title}</h3>
                  <Chip tone="success">Terbit</Chip>
                  {p.is_instant_survey ? <Chip tone="accent">Survei Instan</Chip> : null}
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {propertyTypeLabel(p.property_type)}{p.kost_type ? ` ${p.kost_type}` : ""} • {p.district}, {p.city} • Mulai {formatRupiah(p.units[0]?.monthly_price_idr ?? p.price_idr)}/{p.price_period === "bulan" ? "bulan" : p.price_period}
                </p>
                <div className="flex flex-wrap gap-gutter-sm">
                  {p.units.map((u) => (
                    <span key={u.room_name} className="rounded-md bg-light-surface-container-low px-gutter-sm py-1 font-body text-body-sm text-light-on-surface-variant">
                      {u.room_name}: <strong className="text-light-primary tabular-nums">{u.available_units}/{u.total_units}</strong> kosong
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-gutter-md pt-gutter-xs">
                  <Link href={`/detail-properti/${p.slug}`} className="inline-flex items-center gap-1 font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
                    Lihat Halaman Publik <ExternalLink aria-hidden className="h-3.5 w-3.5" />
                  </Link>
                  <Link href={`/mitra/foto?slug=${p.slug}`} className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
                    Kelola Foto
                  </Link>
                  <Link href={`/mitra/prospek#${p.slug}`} className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
                    Slot Survei
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Tambah properti — honest: onboarding via WhatsApp until partner CRUD exists */}
      <section aria-labelledby="judul-tambah" className="rounded-lg border-2 border-dashed border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <Plus aria-hidden className="h-5 w-5 text-accent" />
          <h2 id="judul-tambah" className="font-title text-title-lg text-light-primary">Tambah Properti Baru</h2>
        </div>
        <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant">
          Penambahan properti mandiri lewat dashboard belum tersedia (dibuka bertahap setelah autentikasi mitra aktif).
          Saat ini pendaftaran properti baru dibantu langsung tim KawanHuni — gratis, tanpa komisi transaksi.
        </p>
        <a href={WA_ONBOARD} className="mt-gutter-md inline-flex items-center justify-center gap-2 rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-secondary">
          Daftar Properti via WhatsApp <BadgeCheck aria-hidden className="h-4 w-4" />
        </a>
        <p className="mt-gutter-sm font-body text-body-sm text-light-on-surface-variant">
          Kuota tersisa: <strong className="text-light-primary">{quotaLeft} slot</strong> pada paket saat ini. Lihat detail kuota di <Link href="/mitra/langganan" className="text-light-primary underline underline-offset-2 hover:text-accent">Langganan &amp; Paket</Link>.
        </p>
      </section>
    </div>
  );
}
