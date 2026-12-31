import Image from "next/image";
import Link from "next/link";

/** Landing footer — navy surface, ecosystem links, official contact. */
export function Footer() {
  return (
    <footer className="bg-light-primary text-light-on-primary">
      <div className="mx-auto grid max-w-7xl gap-gutter-xl px-page-margin py-section md:grid-cols-2 lg:grid-cols-5">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <Image src="/logo.jpg" alt="Logo KawanHuni" width={36} height={36} className="h-9 w-auto rounded" />
            <span className="font-display text-title-lg">KawanHuni</span>
          </div>
          <p className="font-body text-body-md text-light-on-primary/80">
            Platform ekosistem properti untuk seluruh Pulau Sulawesi — menghubungkan pencari hunian dengan pemilik, agen, dan pengembang terverifikasi.
          </p>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md">Jelajahi</h3>
          <Link href="/cari-properti" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Cari Properti</Link>
          <Link href="/cari-properti?tipe=kost" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Kost di Sulawesi</Link>
          <Link href="/cari-properti?tipe=rumah" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Rumah &amp; Cluster</Link>
          <Link href="/cari-properti?tipe=ruko" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Ruko &amp; Komersial</Link>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md">Layanan</h3>
          <span className="font-body text-body-md text-light-on-primary/80">Verifikasi Resmi &amp; Survei Terjadwal</span>
          <a href="https://wa.me/6285150531024" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Booking Fee &amp; Kwitansi Digital</a>
          <Link href="/kalkulator-kpr" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Kalkulator KPR &amp; Pajak Akad</Link>
          <Link href="/cek-status" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Cek Status Booking</Link>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md">Perusahaan</h3>
          <Link href="/tentang-kami" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Tentang Kami &amp; Kontak</Link>
          <Link href="/pusat-bantuan" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Pusat Bantuan &amp; FAQ</Link>
          <Link href="/kebijakan-privasi" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Kebijakan Privasi (UU PDP)</Link>
          <Link href="/akun" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">Akun Saya</Link>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md">Kontak Resmi</h3>
          <a href="https://wa.me/6285150531024" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">
            WhatsApp: 0851-5053-1024
          </a>
          <a href="mailto:kawanhuni@gmail.com" className="font-body text-body-md text-light-on-primary/80 hover:text-accent">
            kawanhuni@gmail.com
          </a>
          <span className="font-body text-body-sm text-light-on-primary/60">
            Sulut · Gorontalo · Sulteng · Sulbar · Sulsel · Sultra
          </span>
        </div>
      </div>
      <div className="border-t border-light-on-primary/10 py-gutter-md text-center font-body text-body-sm text-light-on-primary/60">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> KawanHuni. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}
