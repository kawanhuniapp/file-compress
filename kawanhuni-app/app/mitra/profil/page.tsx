import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Mail, MapPin, ShieldCheck } from "lucide-react";
import { Chip } from "@/components/ui";
import { getPartnerProperties } from "@/lib/data/listings";
import { getPartner } from "@/lib/partners";

export const metadata: Metadata = { title: "Profil Mitra — KawanHuni" };
export const dynamic = "force-static";

const DEMO_PARTNER_ID = "11111111-1111-4111-8111-111111111101";

export default async function MitraProfilPage() {
  const partner = getPartner(DEMO_PARTNER_ID);
  const mine = await getPartnerProperties(DEMO_PARTNER_ID);

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Kartu identitas */}
      <section aria-labelledby="judul-identitas" className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm sm:flex-row sm:items-center">
        <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-light-primary font-headline text-headline-lg text-light-on-primary">
          {partner.initials}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <h2 id="judul-identitas" className="font-headline text-title-lg text-light-primary">{partner.name}</h2>
            <Chip tone="success"><BadgeCheck aria-hidden className="mr-1 h-3.5 w-3.5" /> Terverifikasi</Chip>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">{partner.role}</p>
          <p className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
            <MapPin aria-hidden className="h-4 w-4 text-accent" /> {partner.city}, Sulawesi
          </p>
        </div>
        <div className="flex flex-col gap-1 rounded-md bg-light-surface-container-low p-gutter-md sm:w-56">
          <span className="font-label text-label-md text-light-on-surface-variant">Properti aktif</span>
          <span className="font-headline text-headline-md tabular-nums text-light-primary">{mine.length} properti</span>
          <span className="font-body text-body-sm text-light-on-surface-variant">Paket Reguler</span>
        </div>
      </section>

      {/* Properti milik mitra */}
      <section aria-labelledby="judul-milik" className="flex flex-col gap-gutter-md">
        <h2 id="judul-milik" className="font-title text-title-lg text-light-primary">Properti yang Dikelola</h2>
        <ul className="flex flex-col gap-gutter-sm">
          {mine.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm">
              <span className="min-w-0 truncate font-body text-body-md text-light-primary">{p.title}</span>
              <Link href={`/detail-properti/${p.slug}`} className="shrink-0 font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
                Lihat
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Info akun */}
      <section aria-labelledby="judul-akun" className="grid gap-gutter-md md:grid-cols-2">
        <div className="flex flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm">
          <div className="flex items-center gap-gutter-sm">
            <Mail aria-hidden className="h-4 w-4 text-accent" />
            <h3 className="font-title text-title-md text-light-primary">Email &amp; Kontak</h3>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Email dan nomor WhatsApp mitra hanya tampil sebagai tombol kontak di halaman properti (privasi pencari tetap terjaga).
            Perubahan data kontak dibantu tim KawanHuni sampai pengaturan mandiri aktif.
          </p>
          <a href="https://wa.me/6285150531024?text=Halo%2C%20saya%20ingin%20mengubah%20data%20kontak%20mitra%20KawanHuni." className="mt-auto inline-flex w-fit items-center rounded-md border border-light-primary px-gutter-lg py-2 font-label text-label-md text-light-primary hover:bg-light-surface-container-low">
            Ubah Data Kontak
          </a>
        </div>
        <div className="flex flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm">
          <div className="flex items-center gap-gutter-sm">
            <ShieldCheck aria-hidden className="h-4 w-4 text-accent" />
            <h3 className="font-title text-title-md text-light-primary">Keamanan &amp; Privasi</h3>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Data mitra disimpan sesuai kebijakan privasi. Login mitra terpisah dari akun pencari — aktif setelah autentikasi mitra selesai diintegrasikan.
          </p>
          <div className="mt-auto flex flex-wrap gap-gutter-md">
            <Link href="/kebijakan-privasi" className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">Kebijakan Privasi</Link>
            <Link href="/pusat-bantuan" className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">Pusat Bantuan</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
