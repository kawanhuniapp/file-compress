"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { Chip } from "@/components/ui";
import { PropertyCard } from "@/components/property-card";
import { useSession } from "@/lib/hooks/use-session";
import { useFavorites } from "@/lib/hooks/use-favorites";
import type { PropertySummary } from "@/lib/data/listings";

/** Favorites gallery — the user's hearted properties (local-first, account-synced when available). */
export default function FavoritPage() {
  const { user } = useSession();
  const { ids, status } = useFavorites(user?.id ?? null);
  const [listings, setListings] = useState<PropertySummary[] | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/v1/properties")
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .then((b: { data?: PropertySummary[] }) => {
        if (active) setListings(b.data ?? []);
      })
      .catch(() => {
        if (active) setListings([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const favorites = useMemo(
    () => (listings ?? []).filter((p) => ids.includes(p.id)),
    [listings, ids]
  );

  return (
    <>
      <PublicHeader active="cari" />
      <main className="flex-1 bg-light-surface-container-low">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-page-margin py-section">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="flex items-center gap-gutter-sm font-headline text-headline-lg text-light-primary">
                <Heart aria-hidden className="h-6 w-6 fill-error text-error" /> Properti Favorit
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Koleksi hunian yang Anda simpan — {favorites.length} properti.
              </p>
            </div>
            {status === "synced" ? (
              <Chip tone="success">Tersinkron ke akun Anda</Chip>
            ) : status === "sync-unavailable" ? (
              <Chip tone="warning">Sinkronisasi server belum tersedia — tersimpan di perangkat ini</Chip>
            ) : (
              <Chip>Tersimpan di perangkat ini</Chip>
            )}
          </div>

          {listings === null ? (
            <p className="font-body text-body-md text-light-on-surface-variant">Memuat properti...</p>
          ) : favorites.length === 0 ? (
            <div className="flex flex-col items-center gap-gutter-sm rounded-lg border border-dashed border-light-outline px-gutter-lg py-section text-center">
              <p className="font-title text-title-md text-light-primary">Belum ada properti favorit</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Tekan ikon hati pada kartu properti untuk menyimpannya di sini.
              </p>
              <Link
                href="/cari-properti"
                className="rounded-md bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-secondary"
              >
                Mulai Cari Properti
              </Link>
            </div>
          ) : (
            <div className="grid gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
