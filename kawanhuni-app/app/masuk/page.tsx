import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = { title: "Masuk" };
export const dynamic = "force-static";

export default function MasukPage() {
  return (
    <>
      <PublicHeader />
      <main className="flex flex-1 items-center justify-center bg-light-surface-container-low px-page-margin py-section">
        <div className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-xl shadow-sm">
          <div className="flex flex-col items-center gap-gutter-sm text-center">
            <Image src="/logo.jpg" alt="Logo KawanHuni" width={48} height={48} className="h-12 w-12 rounded" />
            <h1 className="font-headline text-headline-md text-light-primary">Masuk KawanHuni</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Satu akun untuk semua peran — pencari, mitra, dan penghuni.
            </p>
          </div>
          <LoginForm />
          <p className="mt-gutter-md text-center font-body text-body-md text-light-on-surface-variant">
            Belum punya akun?{" "}
            <Link href="/mitra/dashboard" className="font-label text-label-lg text-light-primary underline decoration-accent decoration-2 underline-offset-4">
              Daftar sebagai Pencari
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
