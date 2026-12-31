"use client";

import { useMemo, useState } from "react";
import { BookmarkPlus, Search, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "@/components/property-card";
import { useSavedSearches, type SavedSearch } from "@/lib/hooks/use-saved-searches";
import type { PropertySummary } from "@/lib/data/listings";

const PROVINCES = ["semua", "Sulawesi Selatan", "Sulawesi Utara", "Sulawesi Tengah", "Sulawesi Tenggara", "Gorontalo", "Sulawesi Barat"];
const TYPES = [
  { value: "semua", label: "Semua Tipe" },
  { value: "kost", label: "Kost" },
  { value: "rumah", label: "Rumah" },
  { value: "ruko", label: "Ruko" },
  { value: "villa", label: "Vila" },
];
const PURPOSES = [
  { value: "semua", label: "Sewa & Beli" },
  { value: "sewa", label: "Sewa" },
  { value: "jual", label: "Dijual" },
  { value: "harian", label: "Harian" },
];

export function SearchResults({
  listings,
  initial,
}: {
  listings: PropertySummary[];
  initial: { q: string; provinsi: string; tipe: string; tujuan?: string };
}) {
  const [q, setQ] = useState(initial.q);
  const [province, setProvince] = useState(initial.provinsi);
  const [type, setType] = useState(initial.tipe);
  const [purpose, setPurpose] = useState(initial.tujuan ?? "semua");
  const [showFilters, setShowFilters] = useState(false);
  const { list: saved, add, remove } = useSavedSearches();

  function applySaved(s: SavedSearch) {
    setQ(s.query.q);
    setProvince(s.query.provinsi);
    setType(s.query.tipe);
    setPurpose(s.query.tujuan);
  }

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return listings.filter((p) => {
      if (province !== "semua" && p.province !== province) return false;
      if (type !== "semua" && p.property_type !== type) return false;
      if (purpose !== "semua" && p.listing_purpose !== purpose) return false;
      if (needle) {
        const hay = `${p.title} ${p.city} ${p.province} ${p.district} ${p.property_type}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [listings, q, province, type, purpose]);

  return (
    <div className="mx-auto max-w-7xl px-page-margin py-gutter-lg">
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div className="relative flex flex-1 items-center">
            <Search aria-hidden className="absolute left-3.5 h-4 w-4 text-light-on-surface-variant" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Cari lokasi atau jenis properti"
              placeholder="Ketik nama kota, area, atau jenis properti..."
              className="w-full rounded-md border border-light-outline-variant bg-light-surface py-2.5 pl-10 pr-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant"
            />
          </div>
          <button
            onClick={() => setShowFilters((s) => !s)}
            className="inline-flex items-center gap-1 rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low md:hidden"
            aria-expanded={showFilters}
          >
            <SlidersHorizontal aria-hidden className="h-4 w-4" /> Filter
          </button>
        </div>
        <div className={`${showFilters ? "grid" : "hidden"} grid-cols-1 gap-gutter-sm sm:grid-cols-3 md:grid`}>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">Provinsi</span>
            <select value={province} onChange={(e) => setProvince(e.target.value)} className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface">
              {PROVINCES.map((p) => (
                <option key={p} value={p}>{p === "semua" ? "Semua Provinsi" : p}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">Kategori</span>
            <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface">
              {TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">Tujuan</span>
            <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface">
              {PURPOSES.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-md text-light-on-surface-variant" role="status">
            Menampilkan <span className="font-label tabular-nums text-light-primary">{results.length}</span> properti
          </p>
          <button
            onClick={() => add({ q, provinsi: province, tipe: type, tujuan: purpose })}
            className="inline-flex items-center gap-1 rounded-md border border-light-outline-variant px-gutter-md py-2 font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low"
            aria-label="Simpan pencarian saat ini"
          >
            <BookmarkPlus aria-hidden className="h-4 w-4" /> Simpan Pencarian
          </button>
        </div>

        {saved.length > 0 && (
          <div className="flex flex-col gap-gutter-xs rounded-md bg-light-surface-container-low p-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Pencarian tersimpan (di perangkat ini):
            </span>
            <div className="flex flex-wrap gap-gutter-sm">
              {saved.map((s) => (
                <span
                  key={s.id}
                  className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface pl-gutter-md pr-1 py-1 font-body text-body-sm text-light-on-surface"
                >
                  <button onClick={() => applySaved(s)} className="hover:text-accent" title="Terapkan pencarian ini">
                    {s.label}
                  </button>
                  <button
                    onClick={() => remove(s.id)}
                    aria-label={`Hapus pencarian ${s.label}`}
                    className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-error-container hover:text-on-error-container"
                  >
                    <X aria-hidden className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {results.length === 0 ? (
          <div className="flex flex-col items-center gap-gutter-sm rounded-lg border border-dashed border-light-outline px-gutter-lg py-section text-center">
            <p className="font-title text-title-md text-light-primary">Belum ada properti yang cocok</p>
            <p className="font-body text-body-md text-light-on-surface-variant">Coba ubah kata kunci atau reset filter pencarian Anda.</p>
            <button onClick={() => { setQ(""); setProvince("semua"); setType("semua"); setPurpose("semua"); }} className="rounded-md border border-light-primary px-gutter-md py-2 font-label text-label-md text-light-primary hover:bg-light-surface-container-low">
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
