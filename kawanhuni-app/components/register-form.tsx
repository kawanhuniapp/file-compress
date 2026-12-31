"use client";

import { useState } from "react";
import Link from "next/link";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { SUPABASE_AUTH_CONFIGURED } from "@/lib/supabase/public-config";

type State = "idle" | "loading" | "error" | "unavailable" | "check-email" | "done";

/**
 * Registration form — REAL Supabase email signup via the browser SDK.
 * The project requires email confirmation before first login
 * (mailer_autoconfirm = false), so the success state is "check your inbox"
 * unless Supabase returned an immediate session.
 */
export function RegisterForm() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!SUPABASE_AUTH_CONFIGURED) {
      setState("unavailable");
      setMessage("Autentikasi belum dikonfigurasi pada server ini.");
      return;
    }
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setState("unavailable");
      setMessage("Autentikasi belum dikonfigurasi pada server ini.");
      return;
    }
    if (password.length < 8) {
      setState("error");
      setMessage("Kata sandi minimal 8 karakter.");
      return;
    }
    setState("loading");
    setMessage("");
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: nama } },
    });
    if (error) {
      const m = error.message.toLowerCase();
      if (m.includes("already registered")) {
        setState("error");
        setMessage("Email sudah terdaftar. Silakan masuk atau gunakan email lain.");
      } else if (m.includes("password")) {
        setState("error");
        setMessage("Kata sandi terlalu lemah — gunakan minimal 8 karakter kombinasi yang lebih kuat.");
      } else if (m.includes("too many requests")) {
        setState("error");
        setMessage("Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.");
      } else {
        setState("error");
        setMessage("Pendaftaran gagal. Periksa kembali data Anda atau coba lagi nanti.");
      }
      return;
    }
    if (data.session) {
      setState("done");
      setMessage("Akun berhasil dibuat — Anda otomatis masuk. Mengalihkan...");
      window.setTimeout(() => {
        window.location.href = "/akun";
      }, 900);
      return;
    }
    setState("check-email");
    setMessage(
      `Hampir selesai! Kami mengirim tautan konfirmasi ke ${email}. Buka tautan tersebut untuk mengaktifkan akun Anda, lalu masuk.`
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-gutter-lg flex flex-col gap-gutter-md" noValidate>
      <label className="flex flex-col gap-1">
        <span className="font-label text-label-md text-light-on-surface-variant">Nama Lengkap</span>
        <input
          type="text"
          autoComplete="name"
          required
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama Anda"
          className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-label text-label-md text-light-on-surface-variant">Email</span>
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@email.com"
          className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-label text-label-md text-light-on-surface-variant">Kata Sandi</span>
        <input
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimal 8 karakter"
          className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant"
        />
      </label>

      <button
        type="submit"
        disabled={state === "loading" || state === "check-email" || state === "done"}
        className="rounded-md bg-light-primary px-gutter-lg py-3 font-label text-label-lg text-light-on-primary hover:bg-light-secondary disabled:opacity-60"
      >
        {state === "loading" ? "Memproses..." : "Daftar Sebagai Pencari"}
      </button>

      {message && (
        <p
          role="status"
          className={`rounded-md p-gutter-sm font-body text-body-md ${
            state === "error"
              ? "bg-error-container text-on-error-container"
              : state === "unavailable"
                ? "bg-warning-container text-on-warning-container"
                : state === "check-email"
                  ? "bg-warning-container text-on-warning-container"
                  : "bg-success-container text-on-success-container"
          }`}
        >
          {message}
          {state === "check-email" && (
            <>
              {" "}
              <Link href="/masuk" className="font-label text-label-md underline underline-offset-2">
                Kembali ke halaman masuk
              </Link>
            </>
          )}
        </p>
      )}

      <p className="text-center font-body text-body-sm text-light-on-surface-variant">
        Akun pencari gratis. Pendaftaran akun mitra (pemilik, agen, developer) dengan verifikasi KTP/NIB menyusul pada onboarding mitra.
      </p>
    </form>
  );
}
