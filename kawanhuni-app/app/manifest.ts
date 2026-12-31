import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KawanHuni — Platform Ekosistem Properti Sulawesi",
    short_name: "KawanHuni",
    description:
      "Cari kost, rumah, ruko, dan vila terverifikasi di 6 provinsi Sulawesi, terhubung langsung dengan mitra resmi.",
    lang: "id",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#09245C",
    icons: [
      { src: "/logo.jpg", sizes: "512x512", type: "image/jpeg", purpose: "any" },
    ],
  };
}
