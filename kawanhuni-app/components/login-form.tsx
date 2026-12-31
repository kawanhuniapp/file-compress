"use client";

import { useState } from "react";

/**
 * Login form — posts to /api/v1/auth/login. The endpoint is a documented
 * integration stub until the Supabase service key is configured (Phase 3,
 * ENVIRONMENT_SETUP.md): it returns 501 with setup instructions rather than
 * pretending to authenticate.
 */
export function LoginForm() {
  const [mode, setMode] = useState<"email" | "whatsapp">("email");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "error" | "unavailable">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, email, whatsapp, password }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 501) {
        setState("unavailable");
        setMessage(body?.error?.message ?? "Autentikasi belum dikonfigurasi.");
        return;
      }
      if (!res.ok) {
        setState("error");
        setMessage(body?.error?.message ?? "Gagal masuk. Periksa kembali data Anda.");
        return;
      }
      setMessage("Berhasil — mengalihkan...");
    } catch {
      setState("error");
      setMessage("Tidak dapat menghubungi server. Coba lagi.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-gutter-lg flex flex-col gap-gutter-md" noValidate>
      <div className="grid grid-cols-2 gap-1 rounded-md bg-light-surface-container-low p-1" role="tablist" aria-label="Metode masuk">
        {(["email", "whatsapp"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`rounded py-2 font-label text-label-md transition-colors ${
              mode === m ? "bg-light-primary text-light-on-primary" : "text-light-on-surface-variant hover:text-light-primary"
            }`}
          >
            {m === "email" ? "Email" : "WhatsApp"}
          </button>
        ))}
      </div>

      {mode === "email" ? (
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
      ) : (
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-light-on-surface-variant">Nomor WhatsApp</span>
          <input
            type="tel"
            autoComplete="tel"
            required
            value={whatsapp}
            onChange={(e) => setWhatsatsapp(e.target.value)}
            placeholder="08xx-xxxx-xxxx"
            className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant"
          />
        </label>
      )}

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-md text-light-on-surface-variant">Kata Sandi</span>
        <input
          type="password"
          autoComplete="current-password"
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
        disabled={state === "loading"}
        className="rounded-md bg-light-primary px-gutter-lg py-3 font-label text-label-lg text-light-on-primary hover:bg-light-secondary disabled:opacity-60"
      >
        {state === "loading" ? "Memproses..." : "Masuk"}
      </button>

      {message && (
        <p
          role="status"
          className={`rounded-md p-gutter-sm font-body text-body-md ${
            state === "unavailable"
              ? "bg-warning-container text-on-warning-container"
              : state === "error"
                ? "bg-error-container text-on-error-container"
                : "bg-success-container text-on-success-container"
          }`}
        >
          {message}
        </p>
      )}

      <p className="text-center font-body text-body-sm text-light-on-surface-variant">
        Setelah masuk, verifikasi OTP 6-digit dikirim via WhatsApp (berlaku 180 detik).
      </p>
    </form>
  );
}
