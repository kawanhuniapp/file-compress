import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = { title: "Daftar" };
export const dynamic = "force-static";

export default function DaftarPage() {
  return (
    <>
      <PublicHeader />
      <main className="flex flex-1 items-center justify-center bg-light-surface-container-low px-page-margin py-section">
        <div className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface p-gutter-xl shadow-sm">
          <div className="flex flex-col items-center gap-gutter-sm text-center">
            <Image src="/logo.jpg" alt="Logo KawanHuni" width={48} height={48} className="h-12 w-12 rounded" />
            <h1 className="font-headline text-headline-md text-light-primary">Daftar Akun KawanHuni</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Satu akun untuk semua peran — pencari, mitra, dan penghuni.
            </p>
          </div>
          <RegisterForm />
          <p className="mt-gutter-md text-center font-body text-body-md text-light-on-surface-variant">
            Sudah punya akun?{" "}
            <Link href="/masuk" className="font-label text-label-lg text-light-primary underline decoration-accent decoration-2 underline-offset-4">
              Masuk di sini
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
