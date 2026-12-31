"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Heart, LogOut, Search, ShieldCheck } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { Chip } from "@/components/ui";
import { useSession } from "@/lib/hooks/use-session";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { useSavedSearches } from "@/lib/hooks/use-saved-searches";

/** Account hub — session info, favorites, saved searches. Client page (auth state is client-side). */
export default function AkunPage() {
  const router = useRouter();
  const { user, loading, signOut } = useSession();
  const { ids: favoriteIds, status: favStatus } = useFavorites(user?.id ?? null);
  const { list: savedSearches } = useSavedSearches();

  // Favorites count should reflect actual existing listings — loaded lazily.
  const [knownIds, setKnownIds] = useState<string[] | null>(null);
  useEffect(() => {
    let active = true;
    fetch("/api/v1/properties")
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .then((b: { data?: { id: string }[] }) => {
        if (active) setKnownIds((b.data ?? []).map((p) => p.id));
      })
      .catch(() => setKnownIds([]));
    return () => {
      active = false;
    };
  }, []);
  const favoriteCount =
    knownIds === null ? null : favoriteIds.filter((id) => knownIds.includes(id)).length;

  async function onSignOut() {
    await signOut();
    router.push("/");
  }

  const statusChip =
    favStatus === "synced" ? (
      <Chip tone="success">Favorit tersinkron ke akun</Chip>
    ) : favStatus === "sync-unavailable" ? (
      <Chip tone="warning">Sinkronisasi server favorit belum tersedia — tersimpan di perangkat ini</Chip>
    ) : (
      <Chip>Tersimpan di perangkat ini</Chip>
    );

  return (
    <>
      <PublicHeader />
      <main className="flex-1 bg-light-surface-container-low">
        <div className="mx-auto flex max-w-4xl flex-col gap-gutter-lg px-page-margin py-section">
          {/* Session card */}
          <section className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm">
            {loading ? (
              <p className="font-body text-body-md text-light-on-surface-variant">Memuat sesi Anda...</p>
            ) : user ? (
              <>
                <div className="flex flex-wrap items-center gap-gutter-md">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-light-primary font-headline text-title-lg text-light-on-primary">
                    {(user.email ?? "K").charAt(0).toUpperCase()}
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-headline text-title-lg text-light-primary">
                      {(user.user_metadata?.full_name as string | undefined) ?? "Pengguna KawanHuni"}
                    </span>
                    <span className="truncate font-body text-body-md text-light-on-surface-variant">{user.email}</span>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-1 font-label text-label-md text-success">
                    <ShieldCheck aria-hidden className="h-4 w-4" /> Akun terverifikasi
                  </span>
                </div>
                <div className="flex flex-wrap gap-gutter-sm">
                  <button
                    onClick={onSignOut}
                    className="inline-flex items-center gap-gutter-xs rounded-md border border-light-primary px-gutter-md py-2 font-label text-label-md text-light-primary hover:bg-light-surface-container-low"
                  >
                    <LogOut aria-hidden className="h-4 w-4" /> Keluar
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-start gap-gutter-sm">
                <h1 className="font-headline text-headline-md text-light-primary">Anda belum masuk</h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Masuk untuk menyinkronkan favorit dan pencarian tersimpan ke akun Anda.
                </p>
                <div className="flex gap-gutter-sm">
                  <Link
                    href="/masuk"
                    className="rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-secondary"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/daftar"
                    className="rounded-md border border-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-primary hover:bg-light-surface-container-low"
                  >
                    Daftar
                  </Link>
                </div>
              </div>
            )}
          </section>

          {/* Favorites summary */}
          <section className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 className="flex items-center gap-gutter-xs font-title text-title-lg text-light-primary">
                <Heart aria-hidden className="h-5 w-5 text-error" /> Properti Favorit
              </h2>
              {statusChip}
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {favoriteCount === null ? "Memuat..." : `${favoriteCount} properti tersimpan`} — tekan ikon hati pada kartu properti untuk menambah favorit.
            </p>
            <Link
              href="/akun/favorit"
              className="inline-flex w-fit items-center gap-gutter-xs rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-secondary"
            >
              Lihat Daftar Favorit
            </Link>
          </section>

          {/* Partner portal demo entry */}
          <section className="flex flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
            <h2 className="font-title text-title-lg text-light-primary">Anda Pemilik Properti?</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Kelola listing, foto, slot survei, dan paket langganan Anda di dashboard mitra — tanpa komisi transaksi.
            </p>
            <Link
              href="/mitra/dashboard"
              className="inline-flex w-fit items-center gap-gutter-xs rounded-md border border-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-primary hover:bg-light-surface"
            >
              Buka Dashboard Mitra (Demo)
            </Link>
          </section>

          {/* Saved searches */}
          <section className="flex flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 className="flex items-center gap-gutter-xs font-title text-title-lg text-light-primary">
                <Bookmark aria-hidden className="h-5 w-5 text-accent" /> Pencarian Tersimpan
              </h2>
              <Chip>Tersimpan di perangkat ini</Chip>
            </div>
            {savedSearches.length === 0 ? (
              <p className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
                <Search aria-hidden className="h-4 w-4" />
                Belum ada pencarian tersimpan — simpan dari halaman Cari Properti.
              </p>
            ) : (
              <ul className="flex flex-col gap-gutter-sm">
                {savedSearches.map((s) => (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-gutter-sm rounded-md border border-light-outline-variant px-gutter-md py-2">
                    <Link
                      href={`/cari-properti?q=${encodeURIComponent(s.query.q)}&provinsi=${encodeURIComponent(s.query.provinsi)}&tipe=${encodeURIComponent(s.query.tipe)}${s.query.tujuan && s.query.tujuan !== "semua" ? `&tujuan=${encodeURIComponent(s.query.tujuan)}` : ""}${s.query.kost_type && s.query.kost_type !== "semua" ? `&kost_type=${encodeURIComponent(s.query.kost_type)}` : ""}${s.query.harga && s.query.harga !== "semua" ? `&harga=${encodeURIComponent(s.query.harga)}` : ""}`}
                      className="font-body text-body-md text-light-primary hover:text-accent"
                    >
                      {s.label}
                    </Link>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {new Date(s.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
