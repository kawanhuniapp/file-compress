"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { SUPABASE_AUTH_CONFIGURED } from "@/lib/supabase/public-config";

type Mode = "email" | "whatsapp";
type State = "idle" | "loading" | "error" | "unavailable" | "needs-confirmation";

/** Maps Supabase auth error messages to honest, actionable Indonesian copy. */
function friendlyError(codeOrMessage: string): { text: string; state: State } {
  const m = codeOrMessage.toLowerCase();
  if (m.includes("invalid login credentials")) {
    return { text: "Email atau kata sandi salah. Periksa kembali data Anda.", state: "error" };
  }
  if (m.includes("email not confirmed")) {
    return {
      text: "Email Anda belum dikonfirmasi. Buka tautan konfirmasi yang dikirim ke kotak masuk Anda, lalu coba masuk lagi.",
      state: "needs-confirmation",
    };
  }
  if (m.includes("user not found")) {
    return { text: "Akun tidak ditemukan. Silakan daftar terlebih dahulu.", state: "error" };
  }
  if (m.includes("too many requests")) {
    return { text: "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.", state: "error" };
  }
  return { text: "Gagal masuk. Periksa kembali data Anda atau coba lagi nanti.", state: "error" };
}

/**
 * Login form — REAL Supabase email authentication via the browser SDK
 * (publishable key; RLS protects data). The WhatsApp-OTP tab stays an honest
 * "unavailable" state: the Supabase project has phone auth disabled and the
 * WhatsApp gateway (WA_OTP_GATEWAY_*) is not configured yet.
 */
export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("email");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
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
    setState("loading");
    setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      const friendly = friendlyError(error.message);
      setState(friendly.state);
      setMessage(friendly.text);
      return;
    }
    setState("idle");
    setMessage("Berhasil masuk — mengalihkan ke akun Anda...");
    router.push("/akun");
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
            onClick={() => {
              setMode(m);
              setState("idle");
              setMessage("");
            }}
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
            inputMode="tel"
            disabled
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="08xx-xxxx-xxxx"
            className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant disabled:opacity-50"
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
          disabled={mode === "whatsapp"}
          className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant disabled:opacity-50"
        />
      </label>

      {mode === "whatsapp" && (
        <p className="rounded-md bg-warning-container p-gutter-sm font-body text-body-md text-on-warning-container" role="note">
          Login via OTP WhatsApp belum tersedia di rilis ini — gateway WhatsApp (WA_OTP_GATEWAY_URL / WA_OTP_GATEWAY_KEY) belum dikonfigurasi.
          Silakan gunakan tab <strong>Email</strong> untuk masuk.
        </p>
      )}

      <button
        type="submit"
        disabled={state === "loading" || mode === "whatsapp"}
        className="rounded-md bg-light-primary px-gutter-lg py-3 font-label text-label-lg text-light-on-primary hover:bg-light-secondary disabled:opacity-60"
      >
        {state === "loading" ? "Memproses..." : "Masuk"}
      </button>

      {message && (
        <p
          role="status"
          className={`rounded-md p-gutter-sm font-body text-body-md ${
            state === "unavailable" || state === "needs-confirmation"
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
        {mode === "email"
          ? "Masuk dengan email & kata sandi Anda. Verifikasi OTP WhatsApp 6-digit (180 detik) aktif setelah gateway dikonfigurasi."
          : "Metode OTP WhatsApp menyusul."}
      </p>
    </form>
  );
}
