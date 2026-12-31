"use client";

import { Heart } from "lucide-react";
import { useSession } from "@/lib/hooks/use-session";
import { useFavorites } from "@/lib/hooks/use-favorites";

/**
 * Favorite (wishlist) toggle — heart on property cards & detail sidebar.
 * Local-first; syncs to the signed-in account when possible.
 */
export function FavoriteButton({
  propertyId,
  variant = "card",
}: {
  propertyId: string;
  variant?: "card" | "inline";
}) {
  const { user } = useSession();
  const { has, toggle } = useFavorites(user?.id ?? null);
  const active = has(propertyId);

  if (variant === "inline") {
    return (
      <button
        type="button"
        aria-pressed={active}
        aria-label={active ? "Hapus dari favorit" : "Simpan ke favorit"}
        onClick={() => toggle(propertyId)}
        className={`inline-flex items-center justify-center gap-gutter-xs rounded-md border px-gutter-md py-2.5 font-label text-label-md state-change:duration-150 ${
          active
            ? "border-error bg-error-container text-on-error-container"
            : "border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low"
        }`}
      >
        <Heart aria-hidden className={`h-4 w-4 ${active ? "fill-current" : ""}`} />
        {active ? "Tersimpan" : "Simpan Favorit"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Hapus dari favorit" : "Simpan ke favorit"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(propertyId);
      }}
      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-light-surface/95 shadow-sm state-change:duration-150 hover:scale-105"
    >
      <Heart
        aria-hidden
        className={`h-[18px] w-[18px] ${active ? "fill-error text-error" : "text-light-on-surface-variant"}`}
      />
    </button>
  );
}
