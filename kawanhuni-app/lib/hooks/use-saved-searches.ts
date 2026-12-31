"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "kawanhuni.saved-searches";

export interface SavedSearchQuery {
  q: string;
  provinsi: string;
  tipe: string;
  tujuan: string;
  kost_type: string;
  /** Price preset key — "semua" means all prices. */
  harga: string;
}

export interface SavedSearch {
  id: string;
  label: string;
  query: SavedSearchQuery;
  created_at: string;
}

const DEFAULT_QUERY: SavedSearchQuery = {
  q: "",
  provinsi: "semua",
  tipe: "semua",
  tujuan: "semua",
  kost_type: "semua",
  harga: "semua",
};

function read(): SavedSearch[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return [];
    // Tolerate entries saved before kost_type/harga existed (v1 shape).
    return (parsed as SavedSearch[]).map((s) => ({
      ...s,
      query: { ...DEFAULT_QUERY, ...s.query },
    }));
  } catch {
    return [];
  }
}

function write(list: SavedSearch[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* ignore storage errors */
  }
}

export function labelForQuery(q: SavedSearchQuery): string {
  const parts: string[] = [];
  if (q.q) parts.push(q.q);
  if (q.provinsi && q.provinsi !== "semua") parts.push(q.provinsi);
  if (q.tipe && q.tipe !== "semua") parts.push(q.tipe);
  if (q.tipe === "kost" && q.kost_type && q.kost_type !== "semua") parts.push(`kost ${q.kost_type}`);
  if (q.tujuan && q.tujuan !== "semua") parts.push(q.tujuan);
  if (q.harga && q.harga !== "semua") parts.push(PRICE_LABELS[q.harga]?.toLowerCase() ?? "");
  return parts.filter(Boolean).join(" · ") || "Semua properti";
}

export const PRICE_PRESETS = [
  { value: "semua", label: "Semua Harga", min: 0, max: Infinity },
  { value: "lt500", label: "< Rp500 rb", min: 0, max: 500_000 },
  { value: "500to1jt", label: "Rp500 rb – 1 jt", min: 500_000, max: 1_000_000 },
  { value: "1to5jt", label: "Rp1 – 5 jt", min: 1_000_000, max: 5_000_000 },
  { value: "gt5jt", label: "> Rp5 jt", min: 5_000_000, max: Infinity },
] as const;

const PRICE_LABELS: Record<string, string> = Object.fromEntries(
  PRICE_PRESETS.map((p) => [p.value, p.label])
);

/**
 * Pencarian tersimpan (seeker) — device-local (localStorage).
 * Honest scope: syncs to the account's server-side saved searches when the
 * Neon-backed endpoint ships (Phase 4 full); until then the label states that
 * they live on this device.
 */
export function useSavedSearches() {
  const [list, setList] = useState<SavedSearch[]>([]);

  useEffect(() => {
    setList(read());
  }, []);

  const add = useCallback((query: SavedSearchQuery) => {
    const search: SavedSearch = {
      id: `ss-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label: labelForQuery(query),
      query,
      created_at: new Date().toISOString(),
    };
    setList((prev) => {
      const next = [search, ...prev.filter((s) => s.label !== search.label)].slice(0, 20);
      write(next);
      return next;
    });
    return search;
  }, []);

  const remove = useCallback((id: string) => {
    setList((prev) => {
      const next = prev.filter((s) => s.id !== id);
      write(next);
      return next;
    });
  }, []);

  return { list, add, remove };
}
