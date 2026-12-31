/** KawanHuni shared utilities. */

/** Format IDR per the design system: "Rp 1.250.000/bulan", tabular-nums. */
export function formatRupiah(value: number, period?: string): string {
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/\s/g, " ");
  return period ? `${formatted}/${period}` : formatted;
}

/** Compact display for large prices: "Rp 685 Juta" (landing-card style). */
export function formatRupiahShort(value: number): string {
  if (value >= 1_000_000_000) return `Rp ${(value / 1_000_000_000).toLocaleString("id-ID", { maximumFractionDigits: 2 })} Miliar`;
  if (value >= 1_000_000) {
    const juta = value / 1_000_000;
    return `Rp ${Number.isInteger(juta) ? juta.toLocaleString("id-ID") : juta.toLocaleString("id-ID", { maximumFractionDigits: 1 })} Juta`;
  }
  return formatRupiah(value);
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export const WHATSAPP_HELP = "https://wa.me/6285150531024";

/** Price period display: "bulan" -> "bulan", "sekali_beli" -> "sekali beli". */
export function pricePeriodLabel(p: string): string {
  const map: Record<string, string> = {
    hari: "malam", minggu: "minggu", bulan: "bulan", tahun: "tahun",
    sekali_beli: "sekali beli",
  };
  return map[p] ?? p;
}
