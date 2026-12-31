"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeCheck,
  Building2,
  CalendarDays,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Settings,
} from "lucide-react";

export const MITRA_NAV = [
  { label: "Dashboard", href: "/mitra/dashboard", icon: LayoutDashboard, exact: true },
  { label: "Properti Saya", href: "/mitra/properti", icon: Building2, exact: false },
  { label: "Manajemen Foto", href: "/mitra/foto", icon: ImageIcon, exact: false },
  { label: "Prospek & Survei", href: "/mitra/prospek", icon: CalendarDays, exact: false },
  { label: "Langganan & Paket", href: "/mitra/langganan", icon: BadgeCheck, exact: false },
  { label: "Profil Mitra", href: "/mitra/profil", icon: Settings, exact: false },
] as const;

/**
 * Partner portal navigation — navy sidebar on desktop, horizontal scrolling
 * bar on mobile (designs give mitra portals a sidebar shell ≥ lg).
 */
export function MitraNav({ variant }: { variant: "sidebar" | "mobile" }) {
  const pathname = usePathname();
  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  if (variant === "mobile") {
    return (
      <nav
        aria-label="Navigasi Mitra"
        className="flex gap-gutter-sm overflow-x-auto border-b border-light-outline-variant bg-light-primary px-page-margin-sm py-gutter-sm text-nowrap lg:hidden"
      >
        {MITRA_NAV.map((n) => {
          const active = isActive(n.href, n.exact);
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active ? "page" : undefined}
              className={`flex shrink-0 items-center gap-1 rounded-full px-gutter-md py-1.5 font-label text-label-md ${
                active ? "bg-accent text-on-accent" : "bg-light-secondary text-light-on-primary hover:text-accent"
              }`}
            >
              <n.icon aria-hidden className="h-3.5 w-3.5" /> {n.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="flex flex-1 flex-col gap-1 px-gutter-sm py-gutter-md" aria-label="Navigasi Mitra">
      {MITRA_NAV.map((n) => {
        const active = isActive(n.href, n.exact);
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-gutter-sm rounded-md px-gutter-md py-2.5 font-label text-label-lg ${
              active ? "bg-accent text-on-accent" : "text-light-on-primary/80 hover:bg-light-secondary"
            }`}
          >
            <n.icon aria-hidden className="h-4 w-4" /> {n.label}
          </Link>
        );
      })}
      <Link
        href="/akun"
        className="mt-auto flex items-center gap-gutter-sm rounded-md px-gutter-md py-2.5 font-label text-label-lg text-light-on-primary/70 hover:bg-light-secondary"
      >
        <LogOut aria-hidden className="h-4 w-4" /> Keluar
      </Link>
    </nav>
  );
}
