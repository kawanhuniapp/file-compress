import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/data/listings";

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://kawanhuni-g59q.zai-ai.site";

/** Sitemap — static routes + every active listing detail page. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllSlugs();
  const now = new Date();
  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/cari-properti", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/kalkulator-kpr", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/cek-status", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/tentang-kami", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/pusat-bantuan", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/kebijakan-privasi", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/masuk", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/daftar", priority: 0.3, changeFrequency: "yearly" as const },
  ];
  return [
    ...staticRoutes.map((r) => ({
      url: `${BASE_URL}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...slugs.map((slug) => ({
      url: `${BASE_URL}/detail-properti/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
