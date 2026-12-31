"use client";

import { useState } from "react";
import { formatRupiah } from "@/lib/utils";
import type { UnitType } from "@/lib/data/listings";

/** Unit-type tabs with availability badges — per Stitch detail design. */
export function UnitTabs({ units }: { units: UnitType[] }) {
  const [active, setActive] = useState(0);
  const unit = units[active];
  if (!unit) return null;
  return (
    <div className="mt-gutter-md flex flex-col gap-gutter-md">
      <div className="flex flex-wrap gap-gutter-sm" role="tablist" aria-label="Pilihan tipe unit">
        {units.map((u, i) => (
          <button
            key={u.room_name}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-md border px-gutter-md py-2 font-label text-label-md transition-colors ${
              i === active
                ? "border-light-primary bg-light-primary text-light-on-primary"
                : "border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
            }`}
          >
            {u.room_name}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-gutter-sm rounded-md bg-light-surface-container-low p-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-title text-title-md text-light-primary">{unit.room_name}</span>
          {unit.available_units > 0 ? (
            <span className="rounded-full bg-success-container px-gutter-sm py-0.5 font-label text-label-sm text-on-success-container">
              {unit.available_units} Unit Tersedia
            </span>
          ) : (
            <span className="rounded-full bg-error-container px-gutter-sm py-0.5 font-label text-label-sm text-on-error-container">
              Penuh
            </span>
          )}
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant">{unit.room_size_label}</p>
        <div className="flex flex-wrap items-center gap-2">
          {unit.amenities.map((a) => (
            <span key={a} className="rounded-full bg-light-surface px-gutter-sm py-0.5 font-label text-label-sm text-light-on-surface-variant">
              {a}
            </span>
          ))}
        </div>
        <p className="font-headline text-title-lg tabular-nums text-light-primary">{formatRupiah(unit.monthly_price_idr)}</p>
      </div>
    </div>
  );
}
