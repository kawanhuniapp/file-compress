import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://kawanhuni-g59q.zai-ai.site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/akun"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
