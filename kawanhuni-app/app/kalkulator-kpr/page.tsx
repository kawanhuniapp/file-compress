"use client";

import { useMemo, useState } from "react";
import { Calculator, Landmark, ReceiptText } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { Footer } from "@/components/footer";
import { Chip } from "@/components/ui";
import { formatRupiah } from "@/lib/utils";

/**
 * Kalkulator KPR & Pajak Akad — real client-side math, ported from the Stitch
 * kalkulator_pajak_properti_biaya_akad screen (BPHTB/PPh/NPOPTKP parameters)
 * plus the annuity simulation referenced by its "Simulasi Cicilan KPR" link.
 * All figures are estimates and say so — never a substitute for a notary.
 */

// NPOPTKP (Nilai Perolehan Objek Pajak Tidak Kena Pajak) per design data.
const CITIES: { name: string; npoptkp: number }[] = [
  { name: "Kota Makassar", npoptkp: 80_000_000 },
  { name: "Kota Palu", npoptkp: 60_000_000 },
  { name: "Kota Manado", npoptkp: 60_000_000 },
  { name: "Kota Kendari", npoptkp: 60_000_000 },
  { name: "Kota Gorontalo", npoptkp: 60_000_000 },
  { name: "Kab. Mamuju", npoptkp: 60_000_000 },
];

const FEE_AJB_RATE = 0.01; // Biaya AJB & PPAT — 1% (estimasi per design)
const FEE_BBN = 1_500_000; // Balik nama sertifikat BPN + cek zona
const FEE_AKAD_KPR = 4_500_000; // Biaya akad bank & APHT (hanya skema KPR)
const PPH_RATE = 0.025; // PPh final penjual — 2,5%
const BPHTB_RATE = 0.05; // BPHTB pembeli — 5%

type Tab = "kpr" | "pajak";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-label text-label-md text-light-on-surface-variant">{label}</span>
      {children}
      {hint && <span className="font-body text-body-sm text-light-on-surface-variant/80">{hint}</span>}
    </label>
  );
}

const inputCls =
  "rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md tabular-nums text-light-on-surface placeholder:text-light-on-surface-variant";

export default function KalkulatorKprPage() {
  const [tab, setTab] = useState<Tab>("kpr");

  // --- Cicilan KPR state ---
  const [price, setPrice] = useState("500000000");
  const [dpPercent, setDpPercent] = useState("20");
  const [tenorYears, setTenorYears] = useState("15");
  const [interest, setInterest] = useState("11");

  const kpr = useMemo(() => {
    const p = Math.max(0, Number(price) || 0);
    const dp = Math.min(100, Math.max(0, Number(dpPercent) || 0));
    const years = Math.min(30, Math.max(1, Number(tenorYears) || 0));
    const annual = Math.min(30, Math.max(0, Number(interest) || 0));
    const loan = Math.max(0, p * (1 - dp / 100));
    const r = annual / 100 / 12;
    const n = years * 12;
    const monthly = r > 0 ? (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : loan / n;
    const totalPaid = monthly * n;
    return {
      loan,
      dp: p - loan,
      monthly,
      totalPaid,
      interestTotal: totalPaid - loan,
    };
  }, [price, dpPercent, tenorYears, interest]);

  // --- Pajak & akad state ---
  const [taxPrice, setTaxPrice] = useState("650000000");
  const [city, setCity] = useState(CITIES[0].name);
  const [kprScheme, setKprScheme] = useState(true);

  const pajak = useMemo(() => {
    const p = Math.max(0, Number(taxPrice) || 0);
    const npoptkp = CITIES.find((c) => c.name === city)?.npoptkp ?? 60_000_000;
    const bphtb = Math.max(0, (p - npoptkp) * BPHTB_RATE);
    const ajb = p * FEE_AJB_RATE;
    const pph = p * PPH_RATE;
    const akad = kprScheme ? FEE_AKAD_KPR : 0;
    const buyerTotal = bphtb + ajb + FEE_BBN + akad;
    return { npoptkp, bphtb, ajb, pph, akad, buyerTotal };
  }, [taxPrice, city, kprScheme]);

  return (
    <>
      <PublicHeader active="cari" />
      <main className="flex-1">
        <div className="mx-auto flex max-w-4xl flex-col gap-gutter-lg px-page-margin py-section">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-wide text-accent">Alat Bantu</span>
            <h1 className="flex items-center gap-gutter-sm font-headline text-headline-lg text-light-primary">
              <Calculator aria-hidden className="h-7 w-7 text-accent" /> Kalkulator KPR &amp; Pajak Akad
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Simulasikan cicilan KPR dan estimasi pajak + biaya akad untuk transaksi properti di Sulawesi.
            </p>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-2 gap-1 rounded-md bg-light-surface-container-low p-1" role="tablist" aria-label="Jenis kalkulator">
            {([
              { id: "kpr", label: "Cicilan KPR", icon: Landmark },
              { id: "pajak", label: "Pajak & Biaya Akad", icon: ReceiptText },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center justify-center gap-1 rounded py-2 font-label text-label-md transition-colors ${
                  tab === t.id ? "bg-light-primary text-light-on-primary" : "text-light-on-surface-variant hover:text-light-primary"
                }`}
              >
                <t.icon aria-hidden className="h-4 w-4" /> {t.label}
              </button>
            ))}
          </div>

          {tab === "kpr" ? (
            <section className="grid gap-gutter-lg rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm md:grid-cols-2">
              <div className="flex flex-col gap-gutter-md">
                <Field label="Harga Properti (Rp)">
                  <input type="number" min={0} inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} className={inputCls} />
                </Field>
                <Field label="Uang Muka (DP) — %" hint="Minimum umum bank: 5–20%">
                  <input type="number" min={0} max={100} inputMode="numeric" value={dpPercent} onChange={(e) => setDpPercent(e.target.value)} className={inputCls} />
                </Field>
                <Field label="Tenor — tahun">
                  <input type="number" min={1} max={30} inputMode="numeric" value={tenorYears} onChange={(e) => setTenorYears(e.target.value)} className={inputCls} />
                </Field>
                <Field label="Suku Bunga — % per tahun">
                  <input type="number" min={0} max={30} step="0.1" inputMode="decimal" value={interest} onChange={(e) => setInterest(e.target.value)} className={inputCls} />
                </Field>
              </div>
              <div className="flex flex-col gap-gutter-sm rounded-md bg-light-surface-container-low p-gutter-lg">
                <span className="font-label text-label-md text-light-on-surface-variant">Estimasi Angsuran Bulanan</span>
                <p className="font-headline text-headline-lg tabular-nums text-light-primary">{formatRupiah(Math.round(kpr.monthly))}<span className="font-body text-body-md font-normal text-light-on-surface-variant">/bulan</span></p>
                <dl className="mt-gutter-sm flex flex-col gap-gutter-sm">
                  {[
                    { k: "Uang Muka (DP)", v: formatRupiah(Math.round(kpr.dp)) },
                    { k: "Pokok Pinjaman KPR", v: formatRupiah(Math.round(kpr.loan)) },
                    { k: "Total Bunga (estimasi)", v: formatRupiah(Math.round(kpr.interestTotal)) },
                    { k: "Total Pembayaran", v: formatRupiah(Math.round(kpr.totalPaid)) },
                  ].map((row) => (
                    <div key={row.k} className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant/60 pb-gutter-xs last:border-0">
                      <dt className="font-body text-body-md text-light-on-surface-variant">{row.k}</dt>
                      <dd className="font-label text-label-md tabular-nums text-light-primary">{row.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-auto font-body text-body-sm text-light-on-surface-variant">
                  Simulasi anuitas standar. Angsuran final mengikuti kebijakan bank penyalur KPR rekanan (BTN, Mandiri, BNI, BRI, Bank Sulselbar).
                </p>
              </div>
            </section>
          ) : (
            <section className="grid gap-gutter-lg rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg shadow-sm md:grid-cols-2">
              <div className="flex flex-col gap-gutter-md">
                <Field label="Harga Transaksi Properti (Rp)">
                  <input type="number" min={0} inputMode="numeric" value={taxPrice} onChange={(e) => setTaxPrice(e.target.value)} className={inputCls} />
                </Field>
                <Field label="Kota / Kabupaten (wilayah NPOPTKP)">
                  <select value={city} onChange={(e) => setCity(e.target.value)} className={inputCls}>
                    {CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} (NPOPTKP {formatRupiah(c.npoptkp)})
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Skema Pembelian">
                  <div className="grid grid-cols-2 gap-1 rounded-md bg-light-surface-container-low p-1">
                    {[
                      { id: true, label: "KPR Bank" },
                      { id: false, label: "Cash / Tunai" },
                    ].map((s) => (
                      <button
                        key={String(s.id)}
                        type="button"
                        aria-pressed={kprScheme === s.id}
                        onClick={() => setKprScheme(s.id)}
                        className={`rounded py-2 font-label text-label-md transition-colors ${
                          kprScheme === s.id ? "bg-light-primary text-light-on-primary" : "text-light-on-surface-variant hover:text-light-primary"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>
              <div className="flex flex-col gap-gutter-sm rounded-md bg-light-surface-container-low p-gutter-lg">
                <span className="font-label text-label-md text-light-on-surface-variant">Rincian Estimasi Pajak &amp; Notaris</span>
                <dl className="flex flex-col gap-gutter-sm">
                  {[
                    { k: `BPHTB Pembeli (5% × (Harga − NPOPTKP))`, v: formatRupiah(Math.round(pajak.bphtb)) },
                    { k: "Biaya AJB & PPAT (1% estimasi)", v: formatRupiah(Math.round(pajak.ajb)) },
                    { k: "Balik Nama Sertifikat BPN & Cek Zona", v: formatRupiah(FEE_BBN) },
                    ...(kprScheme ? [{ k: "Biaya Akad Bank & APHT (KPR)", v: formatRupiah(FEE_AKAD_KPR) }] : []),
                    { k: "PPh Final Penjual (2,5% × Harga)", v: formatRupiah(Math.round(pajak.pph)) },
                  ].map((row) => (
                    <div key={row.k} className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant/60 pb-gutter-xs last:border-0">
                      <dt className="font-body text-body-md text-light-on-surface-variant">{row.k}</dt>
                      <dd className="font-label text-label-md tabular-nums text-light-primary">{row.v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-gutter-sm flex flex-col gap-gutter-xs rounded-md bg-light-primary p-gutter-md text-light-on-primary">
                  <span className="font-label text-label-md">Total Biaya Pajak &amp; Legal Pembeli</span>
                  <span className="font-headline text-headline-md tabular-nums">{formatRupiah(Math.round(pajak.buyerTotal))}</span>
                </div>
                <a
                  href="https://wa.me/6285150531024?text=Halo%2C%20saya%20ingin%20dikoneksikan%20dengan%20Notaris%2FPPAT%20rekanan%20KawanHuni."
                  className="mt-gutter-sm inline-flex items-center justify-center rounded-md border border-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-primary hover:bg-light-surface-container-low"
                >
                  Cari Notaris/PPAT
                </a>
              </div>
            </section>
          )}

          <div className="flex items-start gap-gutter-sm rounded-md bg-warning-container p-gutter-md">
            <Chip tone="warning">Estimasi</Chip>
            <p className="font-body text-body-md text-on-warning-container">
              Seluruh angka adalah estimasi berdasarkan parameter umum (BPHTB 5%, PPh final 2,5%, AJB 1%) dan NPOPTKP per perda masing-masing
              kota/kabupaten. Nilai final mengikuti penetapan resmi BPN, bank penyalur, dan notaris/PPAT Anda.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
