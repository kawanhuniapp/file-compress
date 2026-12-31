import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { Chip } from "@/components/ui";

export const metadata: Metadata = { title: "Langganan & Paket — Mitra KawanHuni" };
export const dynamic = "force-static";

/**
 * Paket mitra — kanonik dari desain paket_mitra_kawanhuni
 * (kuota yang sama dipakai di landing /#paket-mitra).
 */
const TIERS = [
  {
    name: "Gratis",
    price: "Rp 0",
    props: 1,
    photos: 5,
    rules: ["1 properti aktif", "5 foto per properti", "Profil mitra terverifikasi dasar", "Tanpa biaya, tanpa komisi"],
  },
  {
    name: "Reguler",
    price: "Rp 10.000",
    props: 3,
    photos: 10,
    rules: ["3 properti aktif", "10 foto per properti", "Slot survei instan", "Pesan WhatsApp dari pencari"],
  },
  {
    name: "Plus",
    price: "Rp 25.000",
    props: 10,
    photos: 15,
    rules: ["10 properti aktif", "15 foto per properti", "Sorotan di hasil pencarian", "Statistik performa listing"],
  },
  {
    name: "Goldplus",
    price: "Rp 30.000",
    props: 25,
    photos: 20,
    rules: ["25 properti aktif", "20 foto per properti", "Prioritas dukungan", "Badge mitra unggulan"],
  },
] as const;

/** Paket aktif akun demo. */
const ACTIVE_TIER = "Reguler";

export default function MitraLanggananPage() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <section aria-labelledby="judul-paket" className="flex flex-col gap-gutter-md">
        <h2 id="judul-paket" className="font-title text-title-lg text-light-primary">Paket Langganan Anda</h2>
        {/* Kartu status */}
        <div className="rounded-lg border border-accent bg-accent-container p-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <p className="font-label text-label-md text-on-accent-container">Paket aktif saat ini</p>
              <p className="font-headline text-headline-lg text-light-primary">{ACTIVE_TIER} • Rp 10.000/bulan</p>
              <p className="font-body text-body-md text-on-accent-container">3 properti aktif • 10 foto per properti • diperpanjang otomatis tiap bulan</p>
            </div>
            <Chip tone="success">Aktif</Chip>
          </div>
        </div>

        {/* 4 tier */}
        <div className="grid gap-gutter-md md:grid-cols-2 xl:grid-cols-4">
          {TIERS.map((t) => {
            const current = t.name === ACTIVE_TIER;
            return (
              <article
                key={t.name}
                className={`flex flex-col gap-gutter-sm rounded-lg border p-gutter-lg shadow-sm ${
                  current ? "border-accent bg-light-surface ring-1 ring-accent" : "border-light-outline-variant bg-light-surface"
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-light-primary">{t.name}</h3>
                  {current ? <Chip tone="accent">Paket Anda</Chip> : null}
                </div>
                <p className="font-headline text-headline-md tabular-nums text-light-primary">
                  {t.price}<span className="font-body text-body-sm font-normal text-light-on-surface-variant">/bulan</span>
                </p>
                <ul className="flex flex-1 flex-col gap-1.5">
                  {t.rules.map((r) => (
                    <li key={r} className="flex items-start gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      <Check aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" /> {r}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* Aturan transparan */}
      <section aria-labelledby="judul-aturan" className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <ShieldCheck aria-hidden className="h-5 w-5 text-accent" />
          <h2 id="judul-aturan" className="font-title text-title-lg text-light-primary">Aturan Langganan yang Transparan</h2>
        </div>
        <ul className="mt-gutter-sm grid gap-gutter-sm font-body text-body-md text-light-on-surface-variant md:grid-cols-2">
          <li className="flex items-start gap-gutter-sm"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-success" /> Tanpa komisi transaksi — harga paket satu-satunya biaya mitra.</li>
          <li className="flex items-start gap-gutter-sm"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-success" /> Naik atau turun paket kapan saja; kuota menyesuaikan di siklus berikutnya.</li>
          <li className="flex items-start gap-gutter-sm"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-success" /> Properti melebihi kuota saat turun paket tetap tayang, hanya tidak bisa menambah baru.</li>
          <li className="flex items-start gap-gutter-sm"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-success" /> Pembayaran dan tagihan bulanan via dashboard (aktif setelah sistem pembayaran terhubung).</li>
        </ul>
        <p className="mt-gutter-md font-body text-body-sm text-light-on-surface-variant">
          Pembayaran langganan masih dibantu tim KawanHuni (transfer/VA). Butuh perubahan paket?{" "}
          <a href="https://wa.me/6285150531024?text=Halo%2C%20saya%20ingin%20mengubah%20paket%20langganan%20mitra%20KawanHuni." className="text-light-primary underline underline-offset-2 hover:text-accent">Hubungi via WhatsApp</a> —
          atau baca <Link href="/pusat-bantuan" className="text-light-primary underline underline-offset-2 hover:text-accent">Pusat Bantuan</Link>.
        </p>
      </section>
    </div>
  );
}
