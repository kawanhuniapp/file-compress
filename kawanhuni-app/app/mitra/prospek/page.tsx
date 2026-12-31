import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, MessageSquareText, Users } from "lucide-react";
import { Chip } from "@/components/ui";
import { getPartnerProperties } from "@/lib/data/listings";

export const metadata: Metadata = { title: "Prospek & Survei — Mitra KawanHuni" };
export const dynamic = "force-static";

const DEMO_PARTNER_ID = "11111111-1111-4111-8111-111111111101";

const MONTHS_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
/** Deterministic id-ID date formatting (no locale/TZ drift between server and client). */
function formatDateId(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS_ID[m - 1]} ${y}`;
}

export default async function MitraProspekPage() {
  const mine = await getPartnerProperties(DEMO_PARTNER_ID);
  const slots = mine.flatMap((p) =>
    p.survey_slots.map((s) => ({ ...s, slug: p.slug, title: p.title, city: p.city }))
  );

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Ringkasan */}
      <div className="grid grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-1 rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant">Slot Survei Terbuka</span>
            <CalendarDays aria-hidden className="h-4 w-4 text-accent" />
          </div>
          <span className="font-headline text-headline-md tabular-nums text-light-primary">{slots.length}</span>
          <span className="font-body text-body-sm text-light-on-surface-variant">Siap dipesan pencari hunian</span>
        </div>
        <div className="flex flex-col gap-1 rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant">Prospek Masuk</span>
            <Users aria-hidden className="h-4 w-4 text-accent" />
          </div>
          <span className="font-headline text-headline-md tabular-nums text-light-primary">0</span>
          <span className="font-body text-body-sm text-light-on-surface-variant">Chat in-app belum diaktifkan</span>
        </div>
      </div>

      {/* Slot survei */}
      <section aria-labelledby="judul-slot" className="flex flex-col gap-gutter-md">
        <h2 id="judul-slot" className="font-title text-title-lg text-light-primary">Jadwal Slot Survei Instan</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Slot berikut tampil publik di halaman detail properti — pencari dapat langsung memesan. Contoh jadwal nyata dari properti Anda:
        </p>
        <div className="grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
          {slots.map((s, i) => (
            <article key={`${s.slug}-${i}`} className="flex flex-col gap-gutter-xs rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md shadow-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <Chip tone="success">Terbuka</Chip>
                <span className="font-label text-label-sm text-light-on-surface-variant">Slot #{i + 1}</span>
              </div>
              <p className="font-headline text-title-md text-light-primary">{formatDateId(s.available_date)}</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">{s.slot_window} WITA</p>
              <p className="mt-auto border-t border-light-outline-variant/60 pt-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                <Link href={`/detail-properti/${s.slug}`} className="text-light-primary underline underline-offset-2 hover:text-accent">{s.title}</Link>
                <span className="block text-body-sm">{s.city}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Prospek / chat — honest empty state */}
      <section aria-labelledby="judul-prospek" className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <MessageSquareText aria-hidden className="h-5 w-5 text-accent" />
          <h2 id="judul-prospek" className="font-title text-title-lg text-light-primary">Chat Prospek &amp; Pemesanan Survei</h2>
        </div>
        <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant">
          Kotak masuk chat mitra belum aktif — fitur ini membutuhkan integrasi autentikasi mitra (fase berikutnya,
          lihat <span className="font-medium">docs/IMPLEMENTATION_PROGRESS.md</span>). Setelah aktif, pesan dari pencari
          dan permintaan survei akan muncul di sini secara real-time.
        </p>
        <p className="mt-gutter-sm font-body text-body-sm text-light-on-surface-variant">
          Sementara itu, pencari tetap bisa menghubungi Anda: pesan WhatsApp langsung tersedia di setiap halaman detail properti,
          dan pemesanan slot survei tercatat di sistem (cek di <Link href="/cek-status" className="text-light-primary underline underline-offset-2 hover:text-accent">Cek Status Booking</Link>).
        </p>
      </section>
    </div>
  );
}
