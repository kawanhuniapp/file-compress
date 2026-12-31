"use client";

import Link from "next/link";
import { UserCircle } from "lucide-react";
import { useSession } from "@/lib/hooks/use-session";

/**
 * Header auth area — shows the signed-in state when a session exists,
 * "Masuk / Daftar" links otherwise. Client component (session lives in
 * localStorage via the Supabase SDK).
 */
export function HeaderAccount() {
  const { user, loading } = useSession();

  if (loading) {
    return <span className="hidden h-9 w-24 animate-pulse rounded bg-light-surface-container-low sm:block" aria-hidden />;
  }

  if (user) {
    return (
      <Link
        href="/akun"
        className="inline-flex items-center gap-gutter-xs rounded border border-light-primary px-gutter-md py-2 font-label text-label-md text-light-primary hover:bg-light-surface-container-low"
      >
        <UserCircle aria-hidden className="h-4 w-4" />
        <span className="max-w-[140px] truncate">{user.email}</span>
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-gutter-sm">
      <Link
        href="/daftar"
        className="hidden font-body text-body-md text-light-on-surface hover:text-accent sm:block"
      >
        Daftar
      </Link>
      <Link
        href="/masuk"
        className="rounded border border-light-primary px-gutter-md py-2 font-label text-label-md text-light-primary hover:bg-light-surface-container-low"
      >
        Masuk
      </Link>
    </div>
  );
}
