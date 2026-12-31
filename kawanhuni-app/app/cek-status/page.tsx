"use client";

import { useState } from "react";
import Link from "next/link";
import { FileSearch, PackageSearch } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { Chip } from "@/components/ui";
import { formatRupiah } from "@/lib/utils";

interface BookingResult {
  code: string;
  booking_type: string;
  status: string;
  total_amount_idr: number;
  created_at: string;
  expires_at: string | null;
  property: { title: string; slug: string; city: string };
}

const STATUS_LABEL: Record<string, { label: string; tone: "warning" | "success" | "error" | "neutral" }> = {
  pending_payment: { label: "Menunggu Pembayaran", tone: "warning" },
  confirmed: { label: "Terkonfirmasi", tone: "success" },
  completed: { label: "Selesai", tone: "success" },
  cancelled: { label: "Dibatalkan", tone: "error" },
  expired: { label: "Kedaluwarsa", tone: "error" },
};

const TYPE_LABEL: Record<string, string> = {
  survey: "Jadwal Survei",
  instant_survey: "Survei Instan Hari Ini",
  rent: "Sewa",
  buy_dp: "DP Pembelian",
};

/**
 * Cek Status Booking — public lookup by receipt code (INV-KH-YYYYMMDD-XXXX).
 * Queries the real bookings table via /api/v1/bookings/status; an unknown
 * code shows an honest "tidak ditemukan" state, never a fabricated booking.
 */
export default function CekStatusPage() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "found" | "notfound" | "error">("idle");
  const [result, setResult] = useState<BookingResult | null>(null);
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setMessage("");
    setResult(null);
    try {
      const res = await fetch(`/api/v1/bookings/status?code=${encodeURIComponent(code.trim())}`);
      const body = await res.json().catch(() => ({}));
      if (res.ok && body?.data) {
        setResult(body.data as BookingResult);
        setState("found");
        return;
      }
      setState(res.status === 404 ? "notfound" : "error");
      setMessage(body?.error?.message ?? "Gagal memeriksa status. Coba lagi nanti.");
    } catch {
      setState("error");
      setMessage("Tidak dapat menghubungi server. Periksa koneksi Anda.");
    }
  }

  return (
    <>
      <PublicHeader active="cari" />
      <main className="flex-1">
        <div className="mx-auto flex max-w-2xl flex-col gap-gutter-lg px-page-margin py-section">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-wide text-accent">Lacak Transaksi</span>
            <h1 className="flex items-center gap-gutter-sm font-headline text-headline-lg text-light-primary">
              <FileSearch aria-hidden className="h-7 w-7 text-accent" /> Cek Status Booking
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Masukkan nomor kwitansi digital Anda (INV-KH-…) untuk melihat status booking terkini.
            </p>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-gutter-sm sm:flex-row">
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="INV-KH-20270101-A1B2"
              aria-label="Nomor kwitansi booking"
              className="flex-1 rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md uppercase tracking-wide text-light-on-surface placeholder:normal-case placeholder:tracking-normal placeholder:text-light-on-surface-variant"
            />
            <button
              type="submit"
              disabled={state === "loading"}
              className="rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-secondary disabled:opacity-60"
            >
              {state === "loading" ? "Memeriksa..." : "Cek Status"}
            </button>
          </form>

          {state === "found" && result && (
            <section className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm" aria-live="polite">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-headline text-title-lg tabular-nums text-light-primary">{result.code}</span>
                <Chip tone={STATUS_LABEL[result.status]?.tone ?? "neutral"}>
                  {STATUS_LABEL[result.status]?.label ?? result.status}
                </Chip>
              </div>
              <div className="flex flex-col gap-gutter-sm rounded-md bg-light-surface-container-low p-gutter-md">
                <Link href={`/detail-properti/${result.property.slug}`} className="font-title text-title-md text-light-primary hover:text-accent">
                  {result.property.title}
                </Link>
                <span className="font-body text-body-md text-light-on-surface-variant">{result.property.city}</span>
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {TYPE_LABEL[result.booking_type] ?? result.booking_type}
                  </span>
                  <span className="font-headline text-title-md tabular-nums text-light-primary">{formatRupiah(result.total_amount_idr)}</span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Dibuat {new Date(result.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Butuh bantuan? Hubungi{" "}
                <a href="https://wa.me/6285150531024" className="font-label text-label-md text-light-primary underline underline-offset-2 hover:text-accent">
                  Pusat Bantuan 0851-5053-1024
                </a>
                .
              </p>
            </section>
          )}

          {state === "notfound" && (
            <div className="flex flex-col items-center gap-gutter-sm rounded-lg border border-dashed border-light-outline px-gutter-lg py-gutter-xl text-center" role="status">
              <PackageSearch aria-hidden className="h-8 w-8 text-accent" />
              <p className="font-title text-title-md text-light-primary">Booking tidak ditemukan</p>
              <p className="font-body text-body-md text-light-on-surface-variant">{message}</p>
            </div>
          )}

          {state === "error" && (
            <p role="alert" className="rounded-md bg-error-container p-gutter-md font-body text-body-md text-on-error-container">
              {message}
            </p>
          )}

          <p className="font-body text-body-sm text-light-on-surface-variant">
            Nomor kwitansi diterbitkan setelah booking fee terverifikasi (format resmi INV-KH-YYYYMMDD-XXXX) dan juga dikirim
            melalui WhatsApp Anda.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
