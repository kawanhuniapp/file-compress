import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import { ServiceWorkerRegister } from "@/components/sw-register";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "KawanHuni — Platform Ekosistem Properti Sulawesi",
    template: "%s — KawanHuni",
  },
  description:
    "Temukan kost, rumah, perumahan, ruko, hingga vila terverifikasi di seluruh Pulau Sulawesi. Terhubung langsung dengan mitra resmi KawanHuni.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/logo.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${poppins.variable} ${inter.variable} min-h-screen flex flex-col`}>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
