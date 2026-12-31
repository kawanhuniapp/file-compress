"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabaseBrowser } from "@/lib/supabase/client";

const STORAGE_KEY = "kawanhuni.favorites";
export type FavoriteStatus = "local" | "synced" | "sync-unavailable";

function readLocal(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeLocal(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* storage full / disabled — favorites stay in memory for this session */
  }
}

/**
 * Seeker favorites — local-first.
 *
 * - Always works on the device (localStorage), so favoriting never depends on
 *   a backend being reachable.
 * - When the visitor is authenticated AND the favorites API is available
 *   (Neon configured), the list is synced to `seeker_favorites` on the server:
 *   on load the server list is merged in and local-only items are pushed up.
 *   If the server is unavailable the status says so honestly
 *   ("sync-unavailable") — it never pretends to have synced.
 */
export function useFavorites(userId: string | null | undefined) {
  const [ids, setIds] = useState<string[]>([]);
  const [status, setStatus] = useState<FavoriteStatus>("local");
  const accessToken = useRef<string | null>(null);

  // Track the current access token for authenticated API calls.
  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase || !userId) {
      accessToken.current = null;
      return;
    }
    let active = true;
    supabase.auth.getSession().then(({ data }: { data: { session: Session | null } }) => {
      if (active) accessToken.current = data.session?.access_token ?? null;
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: string, session: Session | null) => {
      accessToken.current = session?.access_token ?? null;
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [userId]);

  // Load local favorites + merge/sync with the server when signed in.
  useEffect(() => {
    setIds(readLocal());
    setStatus("local");
    if (!userId) return;
    let active = true;
    (async () => {
      try {
        const token = accessToken.current;
        const res = await fetch("/api/v1/favorites", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (!res.ok) {
          if (active) setStatus("sync-unavailable");
          return;
        }
        const body = (await res.json()) as { data?: { property_id: string }[] };
        const serverIds = (body.data ?? []).map((r) => r.property_id);
        if (!active) return;
        const localNow = readLocal();
        const merged = Array.from(new Set([...localNow, ...serverIds]));
        writeLocal(merged);
        setIds(merged);
        setStatus("synced");
        // Push any local-only favorites up to the server.
        const localOnly = localNow.filter((id) => !serverIds.includes(id));
        if (localOnly.length > 0 && token) {
          await fetch("/api/v1/favorites", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify({ ids: localOnly }),
          }).catch(() => undefined);
        }
      } catch {
        if (active) setStatus("sync-unavailable");
      }
    })();
    return () => {
      active = false;
    };
  }, [userId]);

  const toggle = useCallback(
    (propertyId: string) => {
      const wasFavorite = ids.includes(propertyId);
      const next = wasFavorite ? ids.filter((id) => id !== propertyId) : [...ids, propertyId];
      setIds(next);
      writeLocal(next);
      // Best-effort server write when authenticated; local state stays the
      // source of truth for the UI either way.
      const token = accessToken.current;
      if (!userId || !token) return;
      fetch(wasFavorite ? `/api/v1/favorites/${propertyId}` : "/api/v1/favorites", {
        method: wasFavorite ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: wasFavorite ? undefined : JSON.stringify({ ids: [propertyId] }),
      })
        .then((res) => {
          if (!res.ok) setStatus("sync-unavailable");
        })
        .catch(() => setStatus("sync-unavailable"));
    },
    [ids, userId]
  );

  const has = useCallback((propertyId: string) => ids.includes(propertyId), [ids]);

  return { ids, has, toggle, status };
}
