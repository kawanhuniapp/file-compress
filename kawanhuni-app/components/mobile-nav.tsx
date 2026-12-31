"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, Search, UserCircle } from "lucide-react";

/**
 * Mobile bottom navigation — the Stitch mobile variant's bottom nav.
 * Visible below the md breakpoint (the header nav is desktop-only there);
 * the root layout adds matching bottom padding so content is never covered.
 */
export function MobileNav() {
  const pathname = usePathname();
  const items = [
    { label: "Beranda", href: "/", icon: Home, exact: true },
    { label: "Cari", href: "/cari-properti", icon: Search, exact: false },
    { label: "Favorit", href: "/akun/favorit", icon: Heart, exact: false },
    { label: "Akun", href: "/akun", icon: UserCircle, exact: false },
  ];
  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Navigasi Utama Mobile"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-light-outline-variant bg-light-surface md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-4">
        {items.map((item) => {
          const active = isActive(item.href, item.exact);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 px-1 pb-[max(0.375rem,env(safe-area-inset-bottom))] pt-gutter-sm font-label text-label-sm transition-colors state-change ${
                  active ? "text-accent" : "text-light-on-surface-variant"
                }`}
              >
                <item.icon aria-hidden className={`h-5 w-5 ${active ? "text-accent" : ""}`} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
