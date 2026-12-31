import Image from "next/image";
import Link from "next/link";
import { MapPin, Verified, Zap } from "lucide-react";
import { Chip } from "@/components/ui";
import { FavoriteButton } from "@/components/favorite-button";
import { formatRupiah, formatRupiahShort, pricePeriodLabel } from "@/lib/utils";
import type { PropertySummary } from "@/lib/data/listings";

/** Property card — 4:3 image, kost-type badge, room-dims line, verified + instant badges. */
export function PropertyCard({ property }: { property: PropertySummary }) {
  const p = property;
  return (
    <Link
      href={`/detail-properti/${p.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface shadow-sm transition-shadow duration-surface-enter hover:shadow-md"
    >
      <div className="relative aspect-[4/3] bg-light-surface-container-low">
        {p.cover_url ? (
          <Image
            src={p.cover_url}
            alt={p.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
          />
        ) : null}
        <div className="absolute left-3 top-3 flex gap-gutter-xs">
          {p.kost_type && <Chip tone="accent">Kost {p.kost_type}</Chip>}
          {p.is_instant_survey && (
            <Chip tone="success" className="gap-1">
              <Zap className="h-3 w-3" aria-hidden /> Siap Survei
            </Chip>
          )}
        </div>
        <FavoriteButton propertyId={p.id} variant="card" />
      </div>
      <div className="flex flex-1 flex-col gap-gutter-sm p-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-primary line-clamp-2">{p.title}</h3>
          <span className="flex shrink-0 items-center gap-0.5 font-label text-label-sm text-success">
            <Verified className="h-3.5 w-3.5" aria-hidden /> Terverifikasi
          </span>
        </div>
        <p className="flex items-center gap-1 font-body text-body-md text-light-on-surface-variant">
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
          {p.district}, {p.city} · {p.province}
        </p>
        <div className="mt-auto flex items-end justify-between pt-gutter-sm">
          <div className="flex flex-col">
            <span className="font-headline text-title-lg tabular-nums text-light-primary">
              {p.price_period === "sekali_beli" ? formatRupiahShort(p.price_idr) : formatRupiah(p.price_idr)}
            </span>
            {p.price_period !== "sekali_beli" && (
              <span className="font-body text-body-sm text-light-on-surface-variant">
                /{pricePeriodLabel(p.price_period)}
              </span>
            )}
          </div>
          <span className="font-label text-label-md text-light-on-surface-variant">
            {p.bedrooms} KT · {p.bathrooms} KM
          </span>
        </div>
      </div>
    </Link>
  );
}
