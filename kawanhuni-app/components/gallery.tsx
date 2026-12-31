"use client";

import { useState } from "react";
import Image from "next/image";

/** Detail gallery — main image + thumbnail picker (per Stitch detail design). */
export function Gallery({
  media,
  title,
}: {
  media: { cdn_url: string; is_primary: boolean }[];
  title: string;
}) {
  const list = media.length > 0 ? media : [{ cdn_url: "/logo.jpg", is_primary: true }];
  const initial = Math.max(0, list.findIndex((m) => m.is_primary));
  const [active, setActive] = useState(initial);
  const current = list[active] ?? list[0];

  return (
    <div className="flex flex-col gap-gutter-sm">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-light-surface-container-low">
        <Image
          src={current.cdn_url}
          alt={`${title} — foto ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />
      </div>
      {list.length > 1 && (
        <div className="flex gap-gutter-sm overflow-x-auto pb-1" role="tablist" aria-label="Galeri properti">
          {list.map((m, i) => (
            <button
              key={m.cdn_url}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-colors ${
                i === active ? "border-accent" : "border-transparent hover:border-light-outline"
              }`}
            >
              <Image src={m.cdn_url} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
