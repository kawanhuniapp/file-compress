"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "kawanhuni.saved-searches";

export interface SavedSearch {
  id: string;
  label: string;
  query: { q: string; provinsi: string; tipe: string; tujuan: string };
  created_at: string;
}

function read(): SavedSearch[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as SavedSearch[]) : [];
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

export function labelForQuery(q: SavedSearch["query"]): string {
  const parts: string[] = [];
  if (q.q) parts.push(q.q);
  if (q.provinsi && q.provinsi !== "semua") parts.push(q.provinsi);
  if (q.tipe && q.tipe !== "semua") parts.push(q.tipe);
  if (q.tujuan && q.tujuan !== "semua") parts.push(q.tujuan);
  return parts.length ? parts.join(" · ") : "Semua properti";
}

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

  const add = useCallback((query: SavedSearch["query"]) => {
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
