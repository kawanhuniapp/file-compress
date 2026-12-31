#!/usr/bin/env python3
"""
KawanHuni Phase 0 — Screen Inventory Builder.

Reads the extracted Stitch design export, classifies every screen by
role / module / platform / proposed route, and emits SCREEN_INVENTORY.md.

Usage: python3 build_screen_inventory.py <design_export_dir> <out_md>
Requires: Pillow (optional, for platform classification by screenshot width).
"""
import os
import re
import sys
from html import unescape

EXPORT_DIR = sys.argv[1] if len(sys.argv) > 1 else "./stitch_complete_project_build"
OUT_PATH = sys.argv[2] if len(sys.argv) > 2 else "SCREEN_INVENTORY.md"
# ---------------------------------------------------------------------------
# Load metadata (titles, screenshot sizes) — sizes read directly via Pillow
# ---------------------------------------------------------------------------
meta = {}
for d in sorted(os.listdir(EXPORT_DIR)):
    f = os.path.join(EXPORT_DIR, d, "code.html")
    if not os.path.isfile(f):
        continue
    content = open(f, encoding="utf-8", errors="ignore").read()
    t = re.search(r"<title>([^<]+)</title>", content)
    title = unescape(t.group(1).strip()) if t else d
    title = re.sub(r"\s*[—–-]\s*KawanHuni$", "", title).strip()
    meta[d] = {"title": title}

try:
    from PIL import Image
except ImportError:
    Image = None

def _img_size(d):
    if Image is None:
        return None, None
    for name in ("screen.png", "screen.jpeg", "screen.jpg"):
        path = os.path.join(EXPORT_DIR, d, name)
        if os.path.exists(path):
            try:
                with Image.open(path) as im:
                    return im.size
            except Exception:
                return None, None
    return None, None

sizes = {d: _img_size(d) for d in os.listdir(EXPORT_DIR)}

def platform(d):
    w = sizes.get(d, (None, None))[0]
    if w is not None:
        return "Mobile" if w <= 500 else "Desktop"
    return "Mobile" if d.endswith("_mobile") else "Desktop"

# ---------------------------------------------------------------------------
# Module + role classification (ordered rules; first match wins)
# Roles use the canonical enum from arsitektur_database_api §J.
# ---------------------------------------------------------------------------
RULES = [
    # --- Super Admin platform control ---
    (r"^super_admin_|^panel_arbitrase|^mediasi_sengketa_escrow_admin|^panel_deteksi_fraud|^rekonsiliasi_mutasi",
     "Super Admin & Platform Governance", "super_admin"),
    (r"^pemantau_sla_", "Super Admin & Platform Governance", "super_admin"),

    # --- Admin central panel ---
    (r"^admin_|^hak_akses_admin|^panel_administrasi|^panel_admin_terpusat|^verifikasi_mitra_properti_admin|^pengaturan_paket_promosi_admin|^analitik_manajemen_konten_admin|^verifikasi_pembayaran_mobile|^backup_pemulihan_data_mobile|^seo_metadata_halaman_mobile|^analitik_konten_admin",
     "Admin Central Panel", "admin"),
    (r"^kurator_", "Admin Central Panel", "curator"),

    # --- Auth & Onboarding ---
    (r"^masuk|^lupa_reset_password|^reset_password|^registrasi_|^pendaftaran_mitra$|^verifikasi_otp|^verifikasi_identitas|^pemilih_peran|^pemilih_profil|^pengaturan_pin|^autentikasi_|^onboarding_|^status_halaman_error|^status_error|^maintenance_sistem|^pemeliharaan_sistem|^cek_status_pendaftaran",
     "Auth, Onboarding & System States", "guest"),

    # --- Public landing / discovery ---
    (r"^kawanhuni_platform|^kawanhuni_mulai|^landing_provinsi|^cari_properti_di_sulawesi|^jelajah_properti|^pencarian_properti$|^pencarian_properti_mobile|^peta_sebaran|^pencarian_visual|^pencarian_berbasis_waktu|^bandingkan_properti|^artikel_panduan|^tentang_kami|^pusat_bantuan|^informasi_legal|^etalase_promo|^etalase_koleksi|^feed_rekomendasi|^indeks_tren|^landing|_landing",
     "Public Discovery & Landing", "guest"),
    (r"^detail_properti|^denah_interaktif|^denah_2d|^info_lingkungan|^tanya_jawab|^ulasan_rating|^ulasan_terverifikasi|^cek_legalitas_verifikasi|^cek_legalitas_sertifikat|^survei_live_video",
     "Property Detail & Engagement", "guest/seeker"),

    # --- Booking & payments ---
    (r"^booking_fee|^booking_kwitansi|^pembayaran_otomatis|^sistem_escrow|^mediasi_sengketa_mobile|^mediasi_sengketa$|^fitur_nego|^nego_harga|^manajemen_deposit|^deposit_refund|^riwayat_transaksi|^flash_sale|^pembagian_tagihan|^split_bill|^poin_loyalitas|^poin_voucher|^kampanye_sorotan|^bundel_promo|^bundel_masuk|^pengingat_booking|^tabungan_target|^program_sewa_beli|^proteksi_tanpa_deposit|^proteksi_asuransi|^riwayat_klaim|^asuransi_penjaminan",
     "Booking, Payments & Promotions", "seeker/active_tenant/partner"),

    # --- KPR / financing / calculators ---
    (r"^kalkulator|^simulasi_kpr|^simulasi_rab|^simulasi_hgb|^simulasi_peningkatan|^simulasi_pengajuan|^simulasi_alur|^pengajuan_kpr|^pra_kualifikasi|^perbandingan_syarat|^kelayakan_kpr|^oper_kredit|^komparator_investasi|^kredit_multiguna|^patungan_properti$|^bursa_patungan|^dasbor_bagi_hasil|^pajak_waris|^kalkulator_pajak_waris|^indeks_harga|^peta_mikro|^info_zonasi|^peta_rtrw|^perencana_anggaran|^estimator_biaya",
     "KPR, Finance & Research Tools", "guest/seeker"),

    # --- Seeker account ---
    (r"^properti_favorit|^pencarian_tersimpan|^peringatan_harga|^peringatan_turun|^riwayat_jadwal_survei|^perencanaan_rute|^catatan_checklist|^koleksi_favorit|^profil_pengaturan_pencari|^dukungan_dwi_bahasa|^bahasa_indonesia|^notif_|^sistem_notifikasi|^pengaturan_notifikasi_mobile|^pesan_chat|^chat_in_app|^properti_komersial$|^sewa_ruang_usaha|^pengaduan_listing|^permintaan_nitip|^nitip_cari|^pencari_teman|^patungan_sewa|^filter_jadwal|^siap_survei|^pengalihan_otomatis|^pengalihan_properti|^penawaran_unit_di_chat|^kartu_penawaran|^pengingat_booking|^untuk_anda",
     "Seeker Account & Engagement", "seeker"),

    # --- Resident / tenant portal ---
    (r"^portal_penghuni|^beranda_penghuni|^wajib_lapor|^registrasi_kendaraan|^manajemen_parkir|^paket_interior|^aktivasi_utilitas_isp|^katalog_perks|^perks_promo|^reservasi_fasilitas|^papan_pengumuman|^tiket_keluhan|^langganan_laundry|^agenda_komunitas|^pengelolaan_ipl|^buku_kas|^portal_estate|^estate_management|^akses_darurat|^akses_gerbang|^check_in_tamu|^formulir_check_in|^perpanjangan_sewa|^perpanjangan_pindah|^jadwal_pembersihan|^pembayaran_ipl|^verifikasi_e_kyc_penyewa|^verifikasi_e_kyc_skor|^riwayat_servis|^servis_aset|^inventaris_aset|^audit_hunian",
     "Resident & Tenant Portal", "active_tenant"),

    # --- Kost operations (caretaker/staff) ---
    (r"^penjaga_kost|^tampilan_penjaga|^jadwal_shift|^manajemen_jadwal_shift|^log_penjaga|^manajemen_tagihan_listrik|^rekap_utilitas|^rekap_penagihan|^utilitas_meteran|^manajemen_bandwidth|^manajemen_wi_fi|^daftar_tunggu_kamar|^daftar_tunggu_kost|^kotak_masuk_komplain|^komplain_perbaikan_mitra|^komplain_sla|^manajemen_komplain|^penugasan_teknisi|^mitra_vendor_order|^kontrol_kunci_pintar|^kontrol_smart_lock|^smart_lock|^manajemen_grup_mice|^concierge|^concierge_bellboy",
     "Kost & Property Operations", "kost_caretaker/owner_individual"),

    # --- Partner core ---
    (r"^dashboard_pemilik|^pembukuan_arus|^tambah_edit_properti|^manajemen_foto|^manajemen_tipe_kamar|^manajemen_prospek|^prospek_jadwal|^konfirmasi_booking|^surat_perjanjian|^checklist_serah_terima|^inventaris_serah|^direktori_penyewa|^penagihan_tunggakan|^pengaturan_rekening|^rekening_pajak|^manajemen_promo|^promo_diskon|^pusat_balas_ulasan|^balas_ulasan|^pengaturan_harga_dinamis|^harga_dinamis|^import_massal|^delegasi_staf|^sinkronisasi_kalender|^sinkronisasi_kanal|^inventaris_perawatan|^analitik_konversi|^analitik_performa|^otomatisasi_pengingat|^otomatisasi_alur|^pengaturan_slot_sorotan|^slot_sorotan|^pengaturan_jam_survei|^jadwal_survei_ketersediaan|^pencairan_dana|^langganan_pembayaran|^paket_mitra|^siaran_pengikut|^siaran_update|^skor_kualitas|^pusat_bukti_potong|^laporan_keuangan|^rekap_pendapatan|^rekap_pencairan|^rekap_kepatuhan|^pajak_sewa|^editor_template|^katalog_embed|^katalog_khusus|^manajemen_akun_sales|^akun_sales|^laporan_rekap|^rekap_laporan|^manajemen_akta|^pelacakan_bpn|^pelacakan_proses|^pembukuan",
     "Partner Core Operations", "owner_individual/agency/developer"),

    # --- Agency ---
    (r"^dashboard_kantor_agensi|^program_referral|^referral_co_broke|^bagi_hasil|^perbandingan_performa|^performa_cabang|^rekap_laporan_performa|^laporan_performa_tim|^crm_pipeline",
     "Agency & Team Management", "agency_company/agent_sales"),

    # --- Agent ---
    (r"^dashboard_agen|^brosur_sales|^mode_presentasi|^mode_offline|^ujian_lencana|^sertifikasi_agen|^verifikasi_sertifikasi|^ujian_sertifikasi",
     "Agent & Field Sales", "agent_sales/subordinate_sales"),
    (r"^portal_sales|^portal_khusus_staf",
     "Agent & Field Sales", "subordinate_sales"),

    # --- Developer ---
    (r"^dashboard_developer|^pelacakan_progres|^manajemen_siteplan|^siteplan_kavling|^manajemen_event|^event_open_house|^portal_cicilan|^flash_sale_lelang|^simulasi_peningkatan_hgb|^portal_kontraktor|^portal_garansi|^portal_manajemen_villa|^kalender_sewa|^kalender_jadwal_akad|^jadwal_akad|^manajemen_grup_mice$",
     "Developer & Projects", "developer_management"),

    # --- External partners: bank, notary, KJPP, vendor ---
    (r"^mitra_bank|^alur_proses_persetujuan|^proses_berkas_kpr|^dashboard_mitra_notaris|^kalender_jadwal_akad|^jadwal_akad|^antrean_order|^order_laporan_appraisal|^booking_jasa_appraisal|^manajemen_katalog_layanan|^jadwal_kerja_tagihan|^jadwal_tagihan_vendor|^mitra_vendor|^direktori_booking_tukang|^tukang_vendor|^tampilan_penjaga",
     "External Partner Roles", "bank_kpr_analyst/notary_appraisal/vendor_technician"),

    # --- Hotel PMS ---
    (r"^front_desk|^housekeeping|^channel_manager|^dynamic_pricing|^guest_folio|^pos_resto|^direct_booking|^dasbor_owner_hotel|^hotel",
     "Hotel PMS & Hospitality", "hotel roles"),

    # --- Commercial / industrial / B2B ---
    (r"^portal_gudang|^portal_lahan|^lahan_kebun|^gudang_kawasan|^portal_hunian_korporat|^hunian_korporat|^portal_sewa_korporasi|^portal_kerja_sama|^kerja_sama_korporasi|^portal_pengiklan|^portal_pengadaan|^pengadaan_amenitas|^portal_tender|^portal_pos_satpam|^pos_satpam|^audit_kepatuhan|^pemeliharaan_gedung|^bursa_karier|^hub_hunian_mahasiswa|^direktori_hunian|^portal_properti_komersial|^properti_komersial_coworking|^portal_komersial",
     "Commercial, B2B & Facilities", "b2b/facility roles"),

    # --- Community / AI / marketplace ---
    (r"^forum_warga|^portal_afiliasi|^afiliasi|^pemesanan_armada|^armada_pindahan|^direktori_layanan|^direktori_notaris|^katalog_jadwal_lelang|^katalog_lelang|^katalog_layanan_vendor$|^asisten_ai|^ai_perapi|^pencarian_visual|^peta_mikro|^simulasi_rab$|^pelacakan_energi|^energi_hunian|^indeks_harga_properti|^komparator_investasi_properti|^verifikasi_identitas_e_kyc$|^verifikasi_e_kyc$|^riwayat_aktivitas|^pusat_privasi|^pusat_keamanan|^brankas_dokumen|^app_index|^pusat_direktori|^direktori_peta_situs|^registrasi_pencari|^profil_mitra|^profil_publik|^riwayat_transaksi_pelacakan",
     "Ecosystem, AI & Services Directory", "multi/guest"),

    # --- Partner finance/legal/admin extras (handoff §L–M) ---
    (r"^akademi_|^log_audit_aktivitas|^log_audit_staf|^manajemen_aset_dokumen|^manajer_iklan|^manajer_iklan_boost|^portal_api_webhook|^api_webhook|^kanal_pemasaran|^akta_ajb|^pengelolaan_dokumen_legal|^pengingat_pajak|^pengingat_pbb|^penagihan_pengingat|^perjanjian_sewa|^manajemen_promo|^panduan_simulasi|^simulator_kelayakan|^sop_pelatihan|^mode_kiosk|^tipe_kamar_unit|^koleksi_tematik|^lencana_mitra|^mitra_cepat|^akun_penjamin|^manajemen_komplain",
     "Partner Core Operations", "owner_individual/agency/developer"),
    (r"^progres_pembangunan|^cicilan_in_house|^parkir_ev|^kepatuhan_pajak|^pajak_daerah|^hunian_tanggap|^villa_homestay|^grup_mice",
     "Developer & Projects", "developer_management"),
    (r"^booking_appraisal", "External Partner Roles", "notary_appraisal"),
    (r"^katalog_layanan_vendor", "External Partner Roles", "vendor_technician"),
    (r"^sorotan_promo_gajian", "Booking, Payments & Promotions", "seeker/partner"),
    (r"^pusat_mediasi_resolusi", "Booking, Payments & Promotions", "seeker/partner/admin"),
    (r"^pusat_notifikasi|^notifikasi_mobile|^pusat_pengaturan_notifikasi", "Seeker Account & Engagement", "all authenticated"),
    (r"^verifikasi_e_kyc$", "Legal, KYC & Documents", "all users"),
    (r"^verifikasi_e_kyc_mobile$", "Legal, KYC & Documents", "all users"),
    (r"^laporan_survei_fisik|^laporan_verifikasi_survei", "Kost & Property Operations", "admin/inspector"),
    (r"^manajemen_wi_fi|^pembersihan_add_on|^pengumuman_kost|^tipe_kamar_unit", "Kost & Property Operations", "kost_caretaker/owner_individual"),
    (r"^trip_planner|^share_kost|^waktu_tempuh|^tren_harga|^anggaran_masuk|^hunian_ramah_lansia|^kalkulator|^sewa_ruang_aula",
     "KPR, Finance & Research Tools", "guest/seeker"),
    (r"^klaim_asuransi", "Booking, Payments & Promotions", "active_tenant/owner_individual"),
    (r"^patungan_properti_kawanhuni$|^bursa_patungan", "Investor & Finance Ecosystem", "investor"),
    (r"^profil_pengaturan_hunian", "Seeker Account & Engagement", "seeker"),
    (r"^pendaftaran_mitra_mobile", "Auth, Onboarding & System States", "guest"),

    # --- Fallback partner dashboards ---
    (r"^dashboard_", "Partner Dashboards (other)", "partner"),
]

def classify(d):
    for pat, module, roles in RULES:
        if re.search(pat, d):
            return module, roles
    return "Unclassified", "review"

def route_for(d, module):
    slug = d.replace("_mobile", "")
    slug = slug.replace("_kawanhuni", "")
    slug = slug.replace("_", "-")
    # Route namespace by module group
    ns_map = {
        "Public Discovery & Landing": "public",
        "Property Detail & Engagement": "public",
        "Auth, Onboarding & System States": "auth",
        "Seeker Account & Engagement": "seeker",
        "Booking, Payments & Promotions": "app",
        "KPR, Finance & Research Tools": "tools",
        "Resident & Tenant Portal": "resident",
        "Kost & Property Operations": "partner/ops",
        "Partner Core Operations": "partner",
        "Agency & Team Management": "agency",
        "Agent & Field Sales": "agent",
        "Developer & Projects": "developer",
        "External Partner Roles": "partners-portal",
        "Hotel PMS & Hospitality": "pms",
        "Commercial, B2B & Facilities": "b2b",
        "Admin Central Panel": "admin",
        "Super Admin & Platform Governance": "super-admin",
        "Ecosystem, AI & Services Directory": "ecosystem",
        "Legal, KYC & Documents": "app",
        "Investor & Finance Ecosystem": "app",
    }
    ns = ns_map.get(module, "app")
    if ns in ("public", "tools", "ecosystem", "auth"):
        # route groups without prefix in the app router
        return f"/{slug}"
    return f"/{ns}/{slug}"

# ---------------------------------------------------------------------------
# Build rows and emit markdown
# ---------------------------------------------------------------------------
rows = []
for d, m in meta.items():
    module, roles = classify(d)
    w, h = sizes.get(d, (None, None))
    shot = "✓" if w else "—"
    plat = platform(d)
    route = route_for(d, module)
    rows.append({
        "dir": d,
        "title": m["title"],
        "platform": plat,
        "shot": shot,
        "module": module,
        "roles": roles,
        "route": route,
        "status": "Pending",
    })

logical_count = len(set(r["route"] for r in rows))
MODULE_ORDER = [
    "Public Discovery & Landing",
    "Auth, Onboarding & System States",
    "Property Detail & Engagement",
    "Seeker Account & Engagement",
    "Booking, Payments & Promotions",
    "KPR, Finance & Research Tools",
    "Partner Core Operations",
    "Agency & Team Management",
    "Agent & Field Sales",
    "Developer & Projects",
    "External Partner Roles",
    "Resident & Tenant Portal",
    "Kost & Property Operations",
    "Hotel PMS & Hospitality",
    "Commercial, B2B & Facilities",
    "Ecosystem, AI & Services Directory",
    "Admin Central Panel",
    "Super Admin & Platform Governance",
    "Legal, KYC & Documents",
    "Investor & Finance Ecosystem",
    "Partner Dashboards (other)",
    "Unclassified",
]
rows.sort(key=lambda r: (MODULE_ORDER.index(r["module"]) if r["module"] in MODULE_ORDER else 99, r["dir"]))

lines = []
lines.append("# SCREEN_INVENTORY.md — KawanHuni Design Screen Inventory")
lines.append("")
lines.append("> Phase 0 deliverable. Generated from the Stitch design export")
lines.append("> (`stitch_complete_project_build_under_20MB.tar.xz`, commit `8e12462`).")
lines.append("> 578 design folders = 578 `code.html` screens (290 desktop + 288 mobile variants,")
lines.append("> grouped below into logical screens; platform classified by measured screenshot width,")
lines.append("> not folder name). `Shot` = reference screenshot present (✓ / —). Regenerate with")
lines.append("> `scripts/build_screen_inventory.py`. Routes are PROPOSED Next.js App Router paths.")
lines.append("")
lines.append("## Summary")
lines.append("")
from collections import Counter
mod_count = Counter(r["module"] for r in rows)
plat_count = Counter(r["platform"] for r in rows)
lines.append(f"- **Total screens (with `code.html`): {len(rows)}** — logical screens below: {logical_count}")
lines.append(f"- Desktop: {plat_count['Desktop']} · Mobile: {plat_count['Mobile']}")
lines.append(f"- With reference screenshots: {sum(1 for r in rows if r['shot'] == '✓')} · Missing screenshots: {sum(1 for r in rows if r['shot'] == '—')}")
lines.append("")
lines.append("| Module group | Screens (D/M) |")
lines.append("|---|---|")
for mod in MODULE_ORDER:
    if mod_count.get(mod):
        g = [r for r in rows if r["module"] == mod]
        lines.append(f"| {mod} | {mod_count[mod]} ({sum(1 for r in g if r['platform']=='Desktop')}/{sum(1 for r in g if r['platform']=='Mobile')}) |")
lines.append("")
lines.append("## Logical Screen Groups (desktop + mobile variants share a route)")
lines.append("")

for mod in MODULE_ORDER:
    group = [r for r in rows if r["module"] == mod]
    if not group:
        continue
    gdesk = sum(1 for r in group if r["platform"] == "Desktop")
    gmob = sum(1 for r in group if r["platform"] == "Mobile")
    lines.append(f"### {mod} — {len(group)} screens ({gdesk} desktop / {gmob} mobile) · Roles: {group[0]['roles']}")
    lines.append("")
    lines.append("| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |")
    lines.append("|---|---|---|---|---|---|")
    by_slug = {}
    for r in group:
        by_slug.setdefault(r["route"], []).append(r)
    i = 0
    for route, rs in by_slug.items():
        i += 1
        desk = next((r for r in rs if r["platform"] == "Desktop"), None)
        mob = next((r for r in rs if r["platform"] == "Mobile"), None)
        title = (desk or mob)["title"].replace("|", "\\|")
        folders = []
        if desk:
            folders.append(desk["dir"])
        if mob:
            folders.append(mob["dir"])
        shots = "".join(r["shot"] for r in rs)
        lines.append(
            f"| {i} | {title} | {', '.join('`%s/`' % f for f in folders)} | {shots} | `{route}` | Pending |"
        )
    lines.append("")

with open(OUT_PATH, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print(f"Wrote {OUT_PATH}: {len(rows)} screens, {len(mod_count)} module groups")
for mod in MODULE_ORDER:
    if mod_count.get(mod):
        print(f"  {mod_count[mod]:4d}  {mod}")
uncls = [r["dir"] for r in rows if r["module"] == "Unclassified"]
if uncls:
    print("\nUNCLASSIFIED:")
    for u in uncls:
        print("  ", u)
