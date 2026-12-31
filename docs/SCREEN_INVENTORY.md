# SCREEN_INVENTORY.md — KawanHuni Design Screen Inventory

> Phase 0 deliverable. Generated from the Stitch design export
> (`stitch_complete_project_build_under_20MB.tar.xz`, commit `8e12462`).
> 578 design folders = 578 `code.html` screens (290 desktop + 288 mobile variants,
> grouped below into logical screens; platform classified by measured screenshot width,
> not folder name). `Shot` = reference screenshot present (✓ / —). Regenerate with
> `scripts/build_screen_inventory.py`. Routes are PROPOSED Next.js App Router paths.

## Summary

- **Total screens (with `code.html`): 578** — logical screens below: 531
- Desktop: 290 · Mobile: 288
- With reference screenshots: 524 · Missing screenshots: 54

| Module group | Screens (D/M) |
|---|---|
| Public Discovery & Landing | 30 (17/13) |
| Auth, Onboarding & System States | 33 (17/16) |
| Property Detail & Engagement | 16 (8/8) |
| Seeker Account & Engagement | 42 (22/20) |
| Booking, Payments & Promotions | 36 (18/18) |
| KPR, Finance & Research Tools | 55 (24/31) |
| Partner Core Operations | 102 (51/51) |
| Agency & Team Management | 11 (5/6) |
| Agent & Field Sales | 14 (7/7) |
| Developer & Projects | 25 (11/14) |
| External Partner Roles | 16 (8/8) |
| Resident & Tenant Portal | 43 (25/18) |
| Kost & Property Operations | 35 (17/18) |
| Hotel PMS & Hospitality | 16 (8/8) |
| Commercial, B2B & Facilities | 29 (15/14) |
| Ecosystem, AI & Services Directory | 32 (16/16) |
| Admin Central Panel | 27 (14/13) |
| Super Admin & Platform Governance | 14 (7/7) |
| Legal, KYC & Documents | 1 (0/1) |
| Investor & Finance Ecosystem | 1 (0/1) |

## Logical Screen Groups (desktop + mobile variants share a route)

### Public Discovery & Landing — 30 screens (17 desktop / 13 mobile) · Roles: guest

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Artikel & Panduan Properti | `artikel_panduan_properti/`, `artikel_panduan_properti_mobile/` | ✓✓ | `/artikel-panduan-properti` | Pending |
| 2 | Bandingkan Properti | `bandingkan_properti/`, `bandingkan_properti_mobile/` | ✓✓ | `/bandingkan-properti` | Pending |
| 3 | Cari Properti di Sulawesi | `cari_properti_di_sulawesi/` | ✓ | `/cari-properti-di-sulawesi` | Pending |
| 4 | Etalase Koleksi Tematik Mingguan | `etalase_koleksi_tematik_mingguan/` | — | `/etalase-koleksi-tematik-mingguan` | Pending |
| 5 | Etalase Promo Publik Mobile | `etalase_promo_penawaran_mobile/` | ✓ | `/etalase-promo-penawaran` | Pending |
| 6 | Etalase Promo & Penawaran Publik | `etalase_promo_penawaran_publik/` | ✓ | `/etalase-promo-penawaran-publik` | Pending |
| 7 | Feed Rekomendasi Untuk Anda | `feed_rekomendasi_untuk_anda/` | — | `/feed-rekomendasi-untuk-anda` | Pending |
| 8 | Indeks & Tren Harga Pasar Properti Sulawesi | `indeks_tren_harga_pasar_properti_sulawesi/` | ✓ | `/indeks-tren-harga-pasar-properti-sulawesi` | Pending |
| 9 | Informasi & Legal | `informasi_legal/`, `informasi_legal_mobile/` | ✓✓ | `/informasi-legal` | Pending |
| 10 | Jelajah Properti 6 Provinsi Sulawesi | `jelajah_properti_6_provinsi_sulawesi/` | ✓ | `/jelajah-properti-6-provinsi-sulawesi` | Pending |
| 11 | KawanHuni — Mulai Cari Properti di Sulawesi | `kawanhuni_mulai_cari_properti_di_sulawesi/`, `kawanhuni_mulai_cari_properti_di_sulawesi_mobile/` | ✓✓ | `/kawanhuni-mulai-cari-properti-di-sulawesi` | Pending |
| 12 | KawanHuni — Platform Ekosistem Properti Sulawesi | `kawanhuni_platform_ekosistem_properti_sulawesi/`, `kawanhuni_platform_ekosistem_properti_sulawesi_mobile/` | ✓✓ | `/kawanhuni-platform-ekosistem-properti-sulawesi` | Pending |
| 13 | Landing Provinsi Sulawesi | `landing_provinsi_sulawesi_mobile/` | ✓ | `/landing-provinsi-sulawesi` | Pending |
| 14 | Pencarian Berbasis Waktu Tempuh | `pencarian_berbasis_waktu_tempuh/` | ✓ | `/pencarian-berbasis-waktu-tempuh` | Pending |
| 15 | Pencarian Properti | `pencarian_properti_mobile/` | ✓ | `/pencarian-properti` | Pending |
| 16 | Pencarian Visual (Cari dari Foto) | `pencarian_visual_cari_dari_foto/` | ✓ | `/pencarian-visual-cari-dari-foto` | Pending |
| 17 | Pencarian Visual Properti | `pencarian_visual_mobile/` | — | `/pencarian-visual` | Pending |
| 18 | Peta Sebaran Properti | `peta_sebaran_properti_mobile/` | ✓ | `/peta-sebaran-properti` | Pending |
| 19 | Peta Sebaran Properti Sulawesi | `peta_sebaran_properti_sulawesi/` | ✓ | `/peta-sebaran-properti-sulawesi` | Pending |
| 20 | Pusat Bantuan & FAQ | `pusat_bantuan_faq/`, `pusat_bantuan_faq_mobile/` | ✓✓ | `/pusat-bantuan-faq` | Pending |
| 21 | Tentang Kami & Kontak Resmi | `tentang_kami_kontak_resmi/`, `tentang_kami_kontak_resmi_mobile/` | ✓✓ | `/tentang-kami-kontak-resmi` | Pending |
| 22 | Tentang Kami & Kredibilitas | `tentang_kami_kredibilitas_kawanhuni/`, `tentang_kami_kredibilitas_mobile/` | ✓✓ | `/tentang-kami-kredibilitas` | Pending |

### Auth, Onboarding & System States — 33 screens (17 desktop / 16 mobile) · Roles: guest

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Autentikasi & Manajemen Sesi | `autentikasi_manajemen_sesi/` | ✓ | `/autentikasi-manajemen-sesi` | Pending |
| 2 | Autentikasi & Sesi | `autentikasi_sesi_mobile/` | ✓ | `/autentikasi-sesi` | Pending |
| 3 | Cek Status Pendaftaran Mobile | `cek_status_pendaftaran_mobile/` | ✓ | `/cek-status-pendaftaran` | Pending |
| 4 | Cek Status Pendaftaran & Verifikasi | `cek_status_pendaftaran_verifikasi/` | ✓ | `/cek-status-pendaftaran-verifikasi` | Pending |
| 5 | Lupa & Reset Password | `lupa_reset_password/` | ✓ | `/lupa-reset-password` | Pending |
| 6 | Maintenance Sistem | `maintenance_sistem_mobile/` | ✓ | `/maintenance-sistem` | Pending |
| 7 | Masuk | `masuk/`, `masuk_mobile/` | ✓✓ | `/masuk` | Pending |
| 8 | Onboarding & Empty State Pengguna Baru | `onboarding_empty_state_pengguna_baru/`, `onboarding_empty_state_pengguna_baru_mobile/` | ✓✓ | `/onboarding-empty-state-pengguna-baru` | Pending |
| 9 | Selamat Datang di KawanHuni — Ekosistem Properti Sulawesi | `onboarding_sambutan_aplikasi/`, `onboarding_sambutan_aplikasi_mobile/` | ✓✓ | `/onboarding-sambutan-aplikasi` | Pending |
| 10 | Pemeliharaan Sistem Terjadwal | `pemeliharaan_sistem_terjadwal/` | ✓ | `/pemeliharaan-sistem-terjadwal` | Pending |
| 11 | Pilih Peran & Kota Awal Mobile | `pemilih_peran_kota_awal_mobile/` | ✓ | `/pemilih-peran-kota-awal` | Pending |
| 12 | Pilih Peran & Kota Awal Sulawesi | `pemilih_peran_kota_awal_sulawesi/` | ✓ | `/pemilih-peran-kota-awal-sulawesi` | Pending |
| 13 | Pemilih Profil & Ganti Peran | `pemilih_profil_ganti_peran/`, `pemilih_profil_ganti_peran_mobile/` | ✓✓ | `/pemilih-profil-ganti-peran` | Pending |
| 14 | Pendaftaran Mitra | `pendaftaran_mitra/`, `pendaftaran_mitra_mobile/` | ✓✓ | `/pendaftaran-mitra` | Pending |
| 15 | Pengaturan PIN Transaksi 6 Digit | `pengaturan_pin_transaksi_6_digit/` | ✓ | `/pengaturan-pin-transaksi-6-digit` | Pending |
| 16 | Pengaturan PIN Transaksi Mobile | `pengaturan_pin_transaksi_mobile/` | ✓ | `/pengaturan-pin-transaksi` | Pending |
| 17 | Registrasi Kendaraan & Kuota Parkir | `registrasi_kendaraan_kuota_parkir/` | ✓ | `/registrasi-kendaraan-kuota-parkir` | Pending |
| 18 | Registrasi Parkir | `registrasi_parkir_mobile/` | ✓ | `/registrasi-parkir` | Pending |
| 19 | Daftar Akun Pencari & Penghuni | `registrasi_pencari_penghuni/`, `registrasi_pencari_penghuni_mobile/` | ✓✓ | `/registrasi-pencari-penghuni` | Pending |
| 20 | Reset Password | `reset_password_mobile/` | ✓ | `/reset-password` | Pending |
| 21 | Status & Error | `status_error_mobile/` | ✓ | `/status-error` | Pending |
| 22 | Status & Halaman Error | `status_halaman_error/` | ✓ | `/status-halaman-error` | Pending |
| 23 | Verifikasi Identitas e-KYC (KTP & Selfie Liveness) | `verifikasi_identitas_e_kyc_ktp_selfie_liveness/` | ✓ | `/verifikasi-identitas-e-kyc-ktp-selfie-liveness` | Pending |
| 24 | Verifikasi OTP Multi-Kanal | `verifikasi_otp_multi_kanal/`, `verifikasi_otp_multi_kanal_mobile/` | ✓✓ | `/verifikasi-otp-multi-kanal` | Pending |
| 25 | Verifikasi OTP WhatsApp | `verifikasi_otp_whatsapp/`, `verifikasi_otp_whatsapp_mobile/` | ✓✓ | `/verifikasi-otp-whatsapp` | Pending |

### Property Detail & Engagement — 16 screens (8 desktop / 8 mobile) · Roles: guest/seeker

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Cek Legalitas Sertifikat | `cek_legalitas_sertifikat_mobile/` | ✓ | `/cek-legalitas-sertifikat` | Pending |
| 2 | Cek Legalitas & Verifikasi Sertifikat | `cek_legalitas_verifikasi_sertifikat/` | ✓ | `/cek-legalitas-verifikasi-sertifikat` | Pending |
| 3 | Denah 2D & Tur 360° | `denah_2d_tur_360_mobile/` | ✓ | `/denah-2d-tur-360` | Pending |
| 4 | Denah Interaktif 2D & Tur 360° | `denah_interaktif_2d_tur_360/` | ✓ | `/denah-interaktif-2d-tur-360` | Pending |
| 5 | Detail Properti — Kost Putri Harmoni Palu Selatan \| KawanHuni | `detail_properti_kost_putri_harmoni_palu_selatan_kawanhuni/` | ✓ | `/detail-properti-kost-putri-harmoni-palu-selatan` | Pending |
| 6 | Detail Properti | `detail_properti_mobile/` | ✓ | `/detail-properti` | Pending |
| 7 | Info Lingkungan & Akses Sekitar | `info_lingkungan_akses_sekitar/` | ✓ | `/info-lingkungan-akses-sekitar` | Pending |
| 8 | Info Lingkungan Sekitar | `info_lingkungan_sekitar_mobile/` | ✓ | `/info-lingkungan-sekitar` | Pending |
| 9 | Survei Live Video Tour & Verifikasi GPS | `survei_live_video_tour_gps/` | ✓ | `/survei-live-video-tour-gps` | Pending |
| 10 | Survei Live Video Tour Mobile | `survei_live_video_tour_mobile/` | ✓ | `/survei-live-video-tour` | Pending |
| 11 | Tanya-Jawab Publik (Q&A) Properti | `tanya_jawab_publik_q_a_properti/` | ✓ | `/tanya-jawab-publik-q-a-properti` | Pending |
| 12 | Tanya-Jawab (Q&A) | `tanya_jawab_q_a_mobile/` | ✓ | `/tanya-jawab-q-a` | Pending |
| 13 | Ulasan & Rating Terverifikasi | `ulasan_rating_terverifikasi_1/` | ✓ | `/ulasan-rating-terverifikasi-1` | Pending |
| 14 | Ulasan & Rating Terverifikasi | `ulasan_rating_terverifikasi_2/` | ✓ | `/ulasan-rating-terverifikasi-2` | Pending |
| 15 | Ulasan & Rating Terverifikasi Mobile | `ulasan_rating_terverifikasi_mobile/` | ✓ | `/ulasan-rating-terverifikasi` | Pending |
| 16 | Ulasan Terverifikasi | `ulasan_terverifikasi_mobile/` | ✓ | `/ulasan-terverifikasi` | Pending |

### Seeker Account & Engagement — 42 screens (22 desktop / 20 mobile) · Roles: seeker

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Bahasa Indonesia / English | `bahasa_indonesia_english_mobile/` | ✓ | `/seeker/bahasa-indonesia-english` | Pending |
| 2 | Catatan & Checklist Survei Lapangan Pribadi | `catatan_checklist_survei_lapangan_pribadi/` | ✓ | `/seeker/catatan-checklist-survei-lapangan-pribadi` | Pending |
| 3 | Catatan & Checklist Survei | `catatan_checklist_survei_mobile/` | — | `/seeker/catatan-checklist-survei` | Pending |
| 4 | Chat In-App | `chat_in_app_mobile/` | ✓ | `/seeker/chat-in-app` | Pending |
| 5 | Dukungan Dwi-Bahasa (ID / EN) | `dukungan_dwi_bahasa_id_en/` | ✓ | `/seeker/dukungan-dwi-bahasa-id-en` | Pending |
| 6 | Siap Survei Hari Ini (Instant Visit) | `filter_jadwal_siap_survei_hari_ini_instant_visit/` | ✓ | `/seeker/filter-jadwal-siap-survei-hari-ini-instant-visit` | Pending |
| 7 | Kartu Penawaran Alternatif & Booking di Ruang Chat | `kartu_penawaran_alternatif_di_chat/` | — | `/seeker/kartu-penawaran-alternatif-di-chat` | Pending |
| 8 | Koleksi Favorit & Berbagi ke Keluarga | `koleksi_favorit_berbagi_ke_keluarga/` | ✓ | `/seeker/koleksi-favorit-berbagi-ke-keluarga` | Pending |
| 9 | Koleksi Favorit & Keluarga | `koleksi_favorit_keluarga_mobile/` | ✓ | `/seeker/koleksi-favorit-keluarga` | Pending |
| 10 | Nitip Cari Properti | `nitip_cari_properti_mobile/` | ✓ | `/seeker/nitip-cari-properti` | Pending |
| 11 | Notifikasi | `notifikasi_mobile/` | ✓ | `/seeker/notifikasi` | Pending |
| 12 | Patungan Sewa & Cari Teman Sekamar | `patungan_sewa_cari_teman_sekamar/` | ✓ | `/seeker/patungan-sewa-cari-teman-sekamar` | Pending |
| 13 | Patungan Sewa Sekamar | `patungan_sewa_sekamar_mobile/` | ✓ | `/seeker/patungan-sewa-sekamar` | Pending |
| 14 | Penawaran Unit di Chat | `penawaran_unit_di_chat_mobile/` | — | `/seeker/penawaran-unit-di-chat` | Pending |
| 15 | Pencari Teman Sekamar & Share Kost | `pencari_teman_sekamar_share_kost/` | ✓ | `/seeker/pencari-teman-sekamar-share-kost` | Pending |
| 16 | Pencarian Tersimpan | `pencarian_tersimpan_mobile/` | ✓ | `/seeker/pencarian-tersimpan` | Pending |
| 17 | Pencarian Tersimpan & Notifikasi Unit | `pencarian_tersimpan_notifikasi_unit/` | ✓ | `/seeker/pencarian-tersimpan-notifikasi-unit` | Pending |
| 18 | Pengaduan Listing | `pengaduan_listing_mobile/` | ✓ | `/seeker/pengaduan-listing` | Pending |
| 19 | Pengaduan Listing Properti | `pengaduan_listing_properti/` | ✓ | `/seeker/pengaduan-listing-properti` | Pending |
| 20 | Pengalihan Otomatis Properti Penuh | `pengalihan_otomatis_properti_penuh_alternatif_terdekat/` | ✓ | `/seeker/pengalihan-otomatis-properti-penuh-alternatif-terdekat` | Pending |
| 21 | Pengalihan Properti Penuh | `pengalihan_properti_penuh_mobile/` | ✓ | `/seeker/pengalihan-properti-penuh` | Pending |
| 22 | Pengaturan Notifikasi | `pengaturan_notifikasi_mobile/` | ✓ | `/seeker/pengaturan-notifikasi` | Pending |
| 23 | Perencanaan Rute Survei Multi-Unit | `perencanaan_rute_survei_multi_unit/` | ✓ | `/seeker/perencanaan-rute-survei-multi-unit` | Pending |
| 24 | Peringatan Harga Turun Pembanding | `peringatan_harga_turun_pembanding_mobile/` | ✓ | `/seeker/peringatan-harga-turun-pembanding` | Pending |
| 25 | Peringatan Harga Turun & Pembanding Properti | `peringatan_harga_turun_pembanding_properti/` | ✓ | `/seeker/peringatan-harga-turun-pembanding-properti` | Pending |
| 26 | Peringatan Harga & Unit | `peringatan_harga_unit_mobile/` | ✓ | `/seeker/peringatan-harga-unit` | Pending |
| 27 | Peringatan Turun Harga & Unit Kembali Tersedia | `peringatan_turun_harga_unit_kembali_tersedia/` | ✓ | `/seeker/peringatan-turun-harga-unit-kembali-tersedia` | Pending |
| 28 | Permintaan Nitip Cari Properti | `permintaan_nitip_cari_properti/` | ✓ | `/seeker/permintaan-nitip-cari-properti` | Pending |
| 29 | Pesan & Chat In-App | `pesan_chat_in_app/` | ✓ | `/seeker/pesan-chat-in-app` | Pending |
| 30 | Profil & Pengaturan Hunian | `profil_pengaturan_hunian_mobile/` | ✓ | `/seeker/profil-pengaturan-hunian` | Pending |
| 31 | Profil & Pengaturan Pencari Hunian | `profil_pengaturan_pencari_hunian/` | ✓ | `/seeker/profil-pengaturan-pencari-hunian` | Pending |
| 32 | Properti Favorit | `properti_favorit/`, `properti_favorit_mobile/` | ✓✓ | `/seeker/properti-favorit` | Pending |
| 33 | Pusat Notifikasi & Preferensi Kanal | `pusat_notifikasi_preferensi_kanal/` | ✓ | `/seeker/pusat-notifikasi-preferensi-kanal` | Pending |
| 34 | Pusat Notifikasi | `pusat_notifikasi_preferensi_mobile/` | ✓ | `/seeker/pusat-notifikasi-preferensi` | Pending |
| 35 | Pusat Pengaturan Notifikasi & Preferensi Akun | `pusat_pengaturan_notifikasi_preferensi_akun/` | ✓ | `/seeker/pusat-pengaturan-notifikasi-preferensi-akun` | Pending |
| 36 | Riwayat Jadwal Survei | `riwayat_jadwal_survei_mobile/` | ✓ | `/seeker/riwayat-jadwal-survei` | Pending |
| 37 | Riwayat Jadwal Survei Pencari | `riwayat_jadwal_survei_pencari/` | ✓ | `/seeker/riwayat-jadwal-survei-pencari` | Pending |
| 38 | Sewa Ruang Usaha, Kantor Virtual & Aula Per Jam/Hari | `sewa_ruang_usaha_kantor_virtual_aula_per_jam_hari/` | ✓ | `/seeker/sewa-ruang-usaha-kantor-virtual-aula-per-jam-hari` | Pending |
| 39 | Siap Survei Hari Ini | `siap_survei_hari_ini_mobile/` | — | `/seeker/siap-survei-hari-ini` | Pending |
| 40 | Sistem Notifikasi | `sistem_notifikasi/` | ✓ | `/seeker/sistem-notifikasi` | Pending |
| 41 | Untuk Anda | `untuk_anda_mobile/` | — | `/seeker/untuk-anda` | Pending |

### Booking, Payments & Promotions — 36 screens (18 desktop / 18 mobile) · Roles: seeker/active_tenant/partner

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Proteksi Sewa Tanpa Deposit (Zero-Deposit) | `asuransi_penjaminan_tanpa_deposit_zero_deposit_kawanhuni/` | ✓ | `/app/asuransi-penjaminan-tanpa-deposit-zero-deposit` | Pending |
| 2 | Booking Fee & Kwitansi Digital | `booking_fee_kwitansi_digital/` | ✓ | `/app/booking-fee-kwitansi-digital` | Pending |
| 3 | Booking & Kwitansi Digital | `booking_kwitansi_digital_mobile/` | ✓ | `/app/booking-kwitansi-digital` | Pending |
| 4 | Bundel Masuk Kilat | `bundel_masuk_kilat_mobile/` | — | `/app/bundel-masuk-kilat` | Pending |
| 5 | Bundel Promo Masuk Kilat Dalam Aplikasi | `bundel_promo_masuk_kilat_in_app/` | — | `/app/bundel-promo-masuk-kilat-in-app` | Pending |
| 6 | Deposit & Refund | `deposit_refund_mobile/` | ✓ | `/app/deposit-refund` | Pending |
| 7 | Fitur Nego Harga & Riwayat Penawaran | `fitur_nego_harga_riwayat_penawaran/` | ✓ | `/app/fitur-nego-harga-riwayat-penawaran` | Pending |
| 8 | Flash Sale Developer | `flash_sale_developer_mobile/` | ✓ | `/app/flash-sale-developer` | Pending |
| 9 | Flash Sale & Lelang Unit Sisa Developer | `flash_sale_lelang_unit_sisa_developer/` | ✓ | `/app/flash-sale-lelang-unit-sisa-developer` | Pending |
| 10 | Kampanye & Sorotan Promo Gajian Dalam Aplikasi | `kampanye_sorotan_promo_gajian_dalam_aplikasi/` | ✓ | `/app/kampanye-sorotan-promo-gajian-dalam-aplikasi` | Pending |
| 11 | Klaim & Perbaikan | `klaim_asuransi_perbaikan_mobile/` | ✓ | `/app/klaim-asuransi-perbaikan` | Pending |
| 12 | Manajemen Deposit & Refund Akhir Masa Sewa | `manajemen_deposit_refund_akhir_masa_sewa/` | ✓ | `/app/manajemen-deposit-refund-akhir-masa-sewa` | Pending |
| 13 | Mediasi Sengketa | `mediasi_sengketa_mobile/` | ✓ | `/app/mediasi-sengketa` | Pending |
| 14 | Nego Harga | `nego_harga_mobile/` | ✓ | `/app/nego-harga` | Pending |
| 15 | Pembagian Tagihan Patungan (Split Bill) | `pembagian_tagihan_patungan_split_bill/` | ✓ | `/app/pembagian-tagihan-patungan-split-bill` | Pending |
| 16 | Pembayaran Otomatis | `pembayaran_otomatis_mobile/` | ✓ | `/app/pembayaran-otomatis` | Pending |
| 17 | Pembayaran Otomatis (VA & QRIS) | `pembayaran_otomatis_va_qris/` | ✓ | `/app/pembayaran-otomatis-va-qris` | Pending |
| 18 | Pengingat Booking | `pengingat_booking_mobile/` | ✓ | `/app/pengingat-booking` | Pending |
| 19 | Pengingat Booking & Survei Tertunda | `pengingat_booking_survei_tertunda/` | — | `/app/pengingat-booking-survei-tertunda` | Pending |
| 20 | Poin Loyalitas & Voucher Promo | `poin_loyalitas_voucher_promo/` | ✓ | `/app/poin-loyalitas-voucher-promo` | Pending |
| 21 | Poin & Voucher | `poin_voucher_mobile/` | ✓ | `/app/poin-voucher` | Pending |
| 22 | Sewa-Beli (RTO) | `program_sewa_beli_kawanhuni/` | ✓ | `/app/program-sewa-beli` | Pending |
| 23 | Program Sewa-Beli (Rent-to-Own) | `program_sewa_beli_rent_to_own_kawanhuni/` | ✓ | `/app/program-sewa-beli-rent-to-own` | Pending |
| 24 | Proteksi & Asuransi Hunian | `proteksi_asuransi_hunian/` | ✓ | `/app/proteksi-asuransi-hunian` | Pending |
| 25 | Proteksi & Asuransi | `proteksi_asuransi_mobile/` | ✓ | `/app/proteksi-asuransi` | Pending |
| 26 | Proteksi Zero-Deposit | `proteksi_tanpa_deposit_kawanhuni/` | ✓ | `/app/proteksi-tanpa-deposit` | Pending |
| 27 | Pusat Mediasi & Resolusi Sengketa | `pusat_mediasi_resolusi_sengketa/` | ✓ | `/app/pusat-mediasi-resolusi-sengketa` | Pending |
| 28 | Riwayat Klaim Asuransi & Perbaikan Unit | `riwayat_klaim_asuransi_perbaikan_unit/` | ✓ | `/app/riwayat-klaim-asuransi-perbaikan-unit` | Pending |
| 29 | Riwayat Transaksi & Pelacakan Refund Booking | `riwayat_transaksi_pelacakan_refund_booking/` | ✓ | `/app/riwayat-transaksi-pelacakan-refund-booking` | Pending |
| 30 | Riwayat Transaksi & Refund | `riwayat_transaksi_refund_mobile/` | — | `/app/riwayat-transaksi-refund` | Pending |
| 31 | Sistem Escrow & Rekber | `sistem_escrow_rekber_mobile/` | ✓ | `/app/sistem-escrow-rekber` | Pending |
| 32 | Sistem Escrow / Rekening Bersama | `sistem_escrow_rekening_bersama/` | ✓ | `/app/sistem-escrow-rekening-bersama` | Pending |
| 33 | Sorotan Promo Gajian Mitra | `sorotan_promo_gajian_mitra_mobile/` | ✓ | `/app/sorotan-promo-gajian-mitra` | Pending |
| 34 | Split Bill Patungan | `split_bill_patungan_mobile/` | ✓ | `/app/split-bill-patungan` | Pending |
| 35 | Tabungan Target DP Hunian | `tabungan_target_dp_hunian/`, `tabungan_target_dp_hunian_mobile/` | —✓ | `/app/tabungan-target-dp-hunian` | Pending |

### KPR, Finance & Research Tools — 55 screens (24 desktop / 31 mobile) · Roles: guest/seeker

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Anggaran Masuk Hunian | `anggaran_masuk_hunian_mobile/` | ✓ | `/anggaran-masuk-hunian` | Pending |
| 2 | Bursa Patungan Properti (Co-Ownership) | `bursa_patungan_properti_co_ownership_kawanhuni/` | ✓ | `/bursa-patungan-properti-co-ownership` | Pending |
| 3 | Dasbor Bagi Hasil Investor Properti | `dasbor_bagi_hasil_investor_properti/`, `dasbor_bagi_hasil_investor_properti_mobile/` | —— | `/dasbor-bagi-hasil-investor-properti` | Pending |
| 4 | Estimator Biaya Hidup Kawasan Sulawesi | `estimator_biaya_hidup_kawasan_sulawesi/` | ✓ | `/estimator-biaya-hidup-kawasan-sulawesi` | Pending |
| 5 | Estimator Biaya Hidup | `estimator_biaya_hidup_mobile/` | ✓ | `/estimator-biaya-hidup` | Pending |
| 6 | Audit Ramah Lansia & Disabilitas — Mobile | `hunian_ramah_lansia_disabilitas_mobile/` | — | `/hunian-ramah-lansia-disabilitas` | Pending |
| 7 | Indeks Harga Properti & Valuasi AVM Sulawesi | `indeks_harga_properti_valuasi_avm_sulawesi/` | ✓ | `/indeks-harga-properti-valuasi-avm-sulawesi` | Pending |
| 8 | Indeks Harga & AVM | `indeks_harga_valuasi_avm_mobile/` | ✓ | `/indeks-harga-valuasi-avm` | Pending |
| 9 | Info Zonasi & Banjir | `info_zonasi_banjir_mobile/` | ✓ | `/info-zonasi-banjir` | Pending |
| 10 | Info Zonasi, Lebar Jalan & Riwayat Banjir | `info_zonasi_lebar_jalan_riwayat_banjir/` | ✓ | `/info-zonasi-lebar-jalan-riwayat-banjir` | Pending |
| 11 | Kalkulator Estimasi Renovasi & Biaya Pindahan | `kalkulator_estimasi_renovasi_biaya_pindahan/` | ✓ | `/kalkulator-estimasi-renovasi-biaya-pindahan` | Pending |
| 12 | Kalkulator Kelayakan Bangun Kost & Kontrakan | `kalkulator_kelayakan_bangun_kost_kontrakan/`, `kalkulator_kelayakan_bangun_kost_kontrakan_mobile/` | —— | `/kalkulator-kelayakan-bangun-kost-kontrakan` | Pending |
| 13 | Kalkulator KPR | `kalkulator_kpr_mobile/` | ✓ | `/kalkulator-kpr` | Pending |
| 14 | Kalkulator Pajak & Akad | `kalkulator_pajak_akad_mobile/` | ✓ | `/kalkulator-pajak-akad` | Pending |
| 15 | Kalkulator Pajak Properti & Biaya Akad | `kalkulator_pajak_properti_biaya_akad/` | ✓ | `/kalkulator-pajak-properti-biaya-akad` | Pending |
| 16 | Kalkulator Pajak Waris, Hibah & Pemecahan Sertifikat BPN | `kalkulator_pajak_waris_hibah_pemecahan_sertifikat_kawanhuni/` | ✓ | `/kalkulator-pajak-waris-hibah-pemecahan-sertifikat` | Pending |
| 17 | Kalkulator Perbandingan Sewa vs Beli | `kalkulator_perbandingan_sewa_vs_beli/` | ✓ | `/kalkulator-perbandingan-sewa-vs-beli` | Pending |
| 18 | Kalkulator Proyeksi ROI & Imbal Hasil Sewa | `kalkulator_proyeksi_roi_imbal_hasil_sewa/` | ✓ | `/kalkulator-proyeksi-roi-imbal-hasil-sewa` | Pending |
| 19 | Kalkulator Renovasi & Pindahan | `kalkulator_renovasi_pindahan_mobile/` | ✓ | `/kalkulator-renovasi-pindahan` | Pending |
| 20 | Kalkulator ROI Investor | `kalkulator_roi_investor_mobile/` | ✓ | `/kalkulator-roi-investor` | Pending |
| 21 | Kalkulator Sewa vs Beli | `kalkulator_sewa_vs_beli_mobile/` | ✓ | `/kalkulator-sewa-vs-beli` | Pending |
| 22 | Kalkulator & Simulasi KPR | `kalkulator_simulasi_kpr/` | ✓ | `/kalkulator-simulasi-kpr` | Pending |
| 23 | Kelayakan KPR | `kelayakan_kpr_mobile/` | ✓ | `/kelayakan-kpr` | Pending |
| 24 | Komparator Investasi | `komparator_investasi_kawanhuni/` | ✓ | `/komparator-investasi` | Pending |
| 25 | Komparator Investasi Properti vs Instrumen Keuangan | `komparator_investasi_properti_vs_deposito_sbn_emas_kawanhuni/` | ✓ | `/komparator-investasi-properti-vs-deposito-sbn-emas` | Pending |
| 26 | Kredit Multiguna | `kredit_multiguna_agunan_kawanhuni/` | ✓ | `/kredit-multiguna-agunan` | Pending |
| 27 | Kredit Multiguna Renovasi & Agunan Properti | `kredit_multiguna_pembiayaan_renovasi_agunan_kawanhuni/` | ✓ | `/kredit-multiguna-pembiayaan-renovasi-agunan` | Pending |
| 28 | Oper Kredit KPR | `oper_kredit_kpr_mobile/` | ✓ | `/oper-kredit-kpr` | Pending |
| 29 | Pajak Waris & BPN | `pajak_waris_hibah_kawanhuni/` | ✓ | `/pajak-waris-hibah` | Pending |
| 30 | Pengajuan KPR Bank | `pengajuan_kpr_bank_mobile/` | ✓ | `/pengajuan-kpr-bank` | Pending |
| 31 | Syarat & Bunga KPR Bank | `perbandingan_syarat_kpr_bank_mobile/` | ✓ | `/perbandingan-syarat-kpr-bank` | Pending |
| 32 | Perbandingan Syarat & Suku Bunga KPR per Bank | `perbandingan_syarat_suku_bunga_kpr_per_bank/` | ✓ | `/perbandingan-syarat-suku-bunga-kpr-per-bank` | Pending |
| 33 | Perencana Anggaran Masuk Hunian | `perencana_anggaran_masuk_hunian/` | ✓ | `/perencana-anggaran-masuk-hunian` | Pending |
| 34 | Peta Mikro-Risiko Bencana & Utilitas | `peta_mikro_risiko_bencana_utilitas/` | — | `/peta-mikro-risiko-bencana-utilitas` | Pending |
| 35 | Mikro-Risiko & Utilitas | `peta_mikro_risiko_utilitas_mobile/` | ✓ | `/peta-mikro-risiko-utilitas` | Pending |
| 36 | Peta RTRW Sulawesi | `peta_rtrw_infrastruktur_kawanhuni/` | ✓ | `/peta-rtrw-infrastruktur` | Pending |
| 37 | Peta RTRW & Proyek Infrastruktur Sulawesi | `peta_rtrw_proyek_infrastruktur_sulawesi_kawanhuni/` | ✓ | `/peta-rtrw-proyek-infrastruktur-sulawesi` | Pending |
| 38 | Pra-Kualifikasi & Pengajuan KPR Bank Mitra | `pra_kualifikasi_pengajuan_kpr_bank_mitra/` | ✓ | `/pra-kualifikasi-pengajuan-kpr-bank-mitra` | Pending |
| 39 | Sewa Ruang & Aula | `sewa_ruang_aula_mobile/` | ✓ | `/sewa-ruang-aula` | Pending |
| 40 | Share Kost & Teman Sekamar | `share_kost_teman_sekamar_mobile/` | ✓ | `/share-kost-teman-sekamar` | Pending |
| 41 | Simulasi & Alur Oper Kredit KPR | `simulasi_alur_oper_kredit_kpr/` | ✓ | `/simulasi-alur-oper-kredit-kpr` | Pending |
| 42 | Simulasi HGB ke SHM & Roya — Mobile | `simulasi_hgb_ke_shm_roya_mobile/` | — | `/simulasi-hgb-ke-shm-roya` | Pending |
| 43 | KPR Subsidi FLPP | `simulasi_kpr_subsidi_flpp_mobile/` | ✓ | `/simulasi-kpr-subsidi-flpp` | Pending |
| 44 | KPR Syariah | `simulasi_kpr_syariah_kawanhuni/` | ✓ | `/simulasi-kpr-syariah` | Pending |
| 45 | Simulasi & Pengajuan KPR Syariah | `simulasi_pengajuan_kpr_syariah_kawanhuni/` | ✓ | `/simulasi-pengajuan-kpr-syariah` | Pending |
| 46 | Simulasi Take-Over & Refinancing KPR | `simulasi_pengajuan_take_over_refinancing_kpr/`, `simulasi_pengajuan_take_over_refinancing_kpr_mobile/` | ✓✓ | `/simulasi-pengajuan-take-over-refinancing-kpr` | Pending |
| 47 | Simulasi Peningkatan HGB ke SHM & Roya | `simulasi_peningkatan_hgb_ke_shm_roya/` | — | `/simulasi-peningkatan-hgb-ke-shm-roya` | Pending |
| 48 | Simulasi RAB Bangun Rumah dari Nol | `simulasi_rab_bangun_rumah_dari_nol/` | ✓ | `/simulasi-rab-bangun-rumah-dari-nol` | Pending |
| 49 | Simulasi RAB Rumah | `simulasi_rab_rumah_mobile/` | ✓ | `/simulasi-rab-rumah` | Pending |
| 50 | Tren Harga Pasar | `tren_harga_pasar_mobile/` | ✓ | `/tren-harga-pasar` | Pending |
| 51 | Trip Planner Survei | `trip_planner_survei_mobile/` | ✓ | `/trip-planner-survei` | Pending |
| 52 | Waktu Tempuh | `waktu_tempuh_mobile/` | ✓ | `/waktu-tempuh` | Pending |

### Partner Core Operations — 102 screens (51 desktop / 51 mobile) · Roles: owner_individual/agency/developer

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Akademi Mitra | `akademi_mitra_mobile/` | ✓ | `/partner/akademi-mitra` | Pending |
| 2 | Akademi & Standar Layanan Mitra | `akademi_standar_layanan_mitra/` | ✓ | `/partner/akademi-standar-layanan-mitra` | Pending |
| 3 | Akta AJB & BPN Notaris | `akta_ajb_bpn_notaris_mobile/` | ✓ | `/partner/akta-ajb-bpn-notaris` | Pending |
| 4 | Akun Penjamin & Pembayar Keluarga | `akun_penjamin_pembayar_keluarga/`, `akun_penjamin_pembayar_keluarga_mobile/` | —— | `/partner/akun-penjamin-pembayar-keluarga` | Pending |
| 5 | Akun Sales Bawahan | `akun_sales_bawahan_mobile/` | ✓ | `/partner/akun-sales-bawahan` | Pending |
| 6 | Analitik Listing | `analitik_konversi_listing_mobile/` | ✓ | `/partner/analitik-konversi-listing` | Pending |
| 7 | Analitik Konversi Listing | `analitik_performa_listing_corong_konversi/` | ✓ | `/partner/analitik-performa-listing-corong-konversi` | Pending |
| 8 | API & Webhook | `api_webhook_mobile/` | ✓ | `/partner/api-webhook` | Pending |
| 9 | Balas Ulasan | `balas_ulasan_reputasi_mobile/` | ✓ | `/partner/balas-ulasan-reputasi` | Pending |
| 10 | Checklist Serah Terima & Inventaris Kamar | `checklist_serah_terima_inventaris_kamar/` | ✓ | `/partner/checklist-serah-terima-inventaris-kamar` | Pending |
| 11 | Dashboard Pemilik Individu | `dashboard_pemilik_individu_mobile/` | ✓ | `/partner/dashboard-pemilik-individu` | Pending |
| 12 | Dashboard Pemilik Properti | `dashboard_pemilik_properti/` | ✓ | `/partner/dashboard-pemilik-properti` | Pending |
| 13 | Staf & Hak Akses | `delegasi_staf_akses_cabang_mobile/` | ✓ | `/partner/delegasi-staf-akses-cabang` | Pending |
| 14 | Delegasi Staf & Hak Akses | `delegasi_staf_hak_akses_cabang_mitra/` | ✓ | `/partner/delegasi-staf-hak-akses-cabang-mitra` | Pending |
| 15 | Direktori Penyewa & Kontrak | `direktori_penyewa_aktif_kontrak_berjalan/` | ✓ | `/partner/direktori-penyewa-aktif-kontrak-berjalan` | Pending |
| 16 | Direktori Penyewa & Kontrak | `direktori_penyewa_kontrak_mobile/` | ✓ | `/partner/direktori-penyewa-kontrak` | Pending |
| 17 | Template Kontrak | `editor_template_kontrak_mobile/` | ✓ | `/partner/editor-template-kontrak` | Pending |
| 18 | Editor Template Kontrak | `editor_template_kontrak_sewa_tata_tertib/` | ✓ | `/partner/editor-template-kontrak-sewa-tata-tertib` | Pending |
| 19 | Harga Dinamis | `harga_dinamis_durasi_sewa_mobile/` | ✓ | `/partner/harga-dinamis-durasi-sewa` | Pending |
| 20 | Import Massal Properti | `import_massal_properti_csv_excel/` | ✓ | `/partner/import-massal-properti-csv-excel` | Pending |
| 21 | Import Massal Properti | `import_massal_properti_mobile/` | ✓ | `/partner/import-massal-properti` | Pending |
| 22 | Inventaris & Servis | `inventaris_perawatan_aset_mobile/` | ✓ | `/partner/inventaris-perawatan-aset` | Pending |
| 23 | Inventaris Serah Terima | `inventaris_serah_terima_mobile/` | ✓ | `/partner/inventaris-serah-terima` | Pending |
| 24 | Jadwal Survei & Ketersediaan Mobile | `jadwal_survei_ketersediaan_mobile/` | ✓ | `/partner/jadwal-survei-ketersediaan` | Pending |
| 25 | Kanal Pemasaran | `kanal_pemasaran_mobile/` | ✓ | `/partner/kanal-pemasaran` | Pending |
| 26 | Katalog & Embed Mitra | `katalog_embed_mitra_mobile/` | ✓ | `/partner/katalog-embed-mitra` | Pending |
| 27 | Katalog Khusus & Embed Widget Mitra | `katalog_khusus_embed_widget_mitra/` | ✓ | `/partner/katalog-khusus-embed-widget-mitra` | Pending |
| 28 | Koleksi Tematik Mingguan | `koleksi_tematik_mobile/` | — | `/partner/koleksi-tematik` | Pending |
| 29 | Konfirmasi Booking & Tagihan Sewa Berulang | `konfirmasi_booking_tagihan_sewa_berulang/` | ✓ | `/partner/konfirmasi-booking-tagihan-sewa-berulang` | Pending |
| 30 | Konfirmasi Booking & Tagihan Sewa | `konfirmasi_booking_tagihan_sewa_mobile/` | ✓ | `/partner/konfirmasi-booking-tagihan-sewa` | Pending |
| 31 | Langganan & Pembayaran Mitra | `langganan_pembayaran_mitra/` | ✓ | `/partner/langganan-pembayaran-mitra` | Pending |
| 32 | Langganan & Pembayaran | `langganan_pembayaran_mobile/` | ✓ | `/partner/langganan-pembayaran` | Pending |
| 33 | Laporan Keuangan, Arus Kas & Pajak Mitra | `laporan_keuangan_arus_kas_pajak_mitra/` | ✓ | `/partner/laporan-keuangan-arus-kas-pajak-mitra` | Pending |
| 34 | Laporan Keuangan & Komisi | `laporan_keuangan_komisi_mobile/` | ✓ | `/partner/laporan-keuangan-komisi` | Pending |
| 35 | Keuangan & Pajak | `laporan_keuangan_pajak_mobile/` | ✓ | `/partner/laporan-keuangan-pajak` | Pending |
| 36 | Laporan Keuangan, Pajak & Rekap Komisi | `laporan_keuangan_pajak_rekap_komisi/` | ✓ | `/partner/laporan-keuangan-pajak-rekap-komisi` | Pending |
| 37 | Lencana Mitra Cepat Balas & Peringkat Respons | `lencana_mitra_cepat_balas_peringkat_respons/` | — | `/partner/lencana-mitra-cepat-balas-peringkat-respons` | Pending |
| 38 | Log Audit Aktivitas Staf Mitra | `log_audit_aktivitas_staf_mitra/` | ✓ | `/partner/log-audit-aktivitas-staf-mitra` | Pending |
| 39 | Log Audit Staf | `log_audit_staf_mitra_mobile/` | ✓ | `/partner/log-audit-staf-mitra` | Pending |
| 40 | Manajemen Akta AJB & Pelacakan BPN | `manajemen_akta_ajb_pelacakan_bpn_notaris/` | ✓ | `/partner/manajemen-akta-ajb-pelacakan-bpn-notaris` | Pending |
| 41 | Manajemen Akun Sales Bawahan | `manajemen_akun_sales_bawahan/` | ✓ | `/partner/manajemen-akun-sales-bawahan` | Pending |
| 42 | Manajemen e-Meterai & e-Sign Dokumen | `manajemen_aset_dokumen_e_meterai_e_sign/`, `manajemen_aset_dokumen_e_meterai_e_sign_mobile/` | —✓ | `/partner/manajemen-aset-dokumen-e-meterai-e-sign` | Pending |
| 43 | Manajemen Foto Properti | `manajemen_foto_properti/`, `manajemen_foto_properti_mobile/` | ✓✓ | `/partner/manajemen-foto-properti` | Pending |
| 44 | Manajemen Promo & Diskon | `manajemen_promo_kode_diskon_unit/` | ✓ | `/partner/manajemen-promo-kode-diskon-unit` | Pending |
| 45 | Manajemen Prospek (Leads) & Jadwal Survei | `manajemen_prospek_leads_jadwal_survei/` | ✓ | `/partner/manajemen-prospek-leads-jadwal-survei` | Pending |
| 46 | Manajemen Tipe Kamar & Unit | `manajemen_tipe_kamar_unit/` | ✓ | `/partner/manajemen-tipe-kamar-unit` | Pending |
| 47 | Manajer Iklan & Boost Mandiri | `manajer_iklan_boost_mandiri/` | ✓ | `/partner/manajer-iklan-boost-mandiri` | Pending |
| 48 | Manajer Iklan & Boost | `manajer_iklan_boost_mobile/` | ✓ | `/partner/manajer-iklan-boost` | Pending |
| 49 | Mitra Cepat Balas | `mitra_cepat_balas_mobile/` | — | `/partner/mitra-cepat-balas` | Pending |
| 50 | Mode Kiosk Galeri | `mode_kiosk_galeri_mobile/` | ✓ | `/partner/mode-kiosk-galeri` | Pending |
| 51 | Mode Kiosk & Galeri Pemasaran Walk-In | `mode_kiosk_galeri_pemasaran_walk_in/` | ✓ | `/partner/mode-kiosk-galeri-pemasaran-walk-in` | Pending |
| 52 | Otomatisasi Pengingat & Alur Kerja Mitra | `otomatisasi_pengingat_alur_kerja_mitra/`, `otomatisasi_pengingat_alur_kerja_mitra_mobile/` | —— | `/partner/otomatisasi-pengingat-alur-kerja-mitra` | Pending |
| 53 | Pajak Sewa Kost | `pajak_sewa_kost_mobile/` | ✓ | `/partner/pajak-sewa-kost` | Pending |
| 54 | Paket Mitra KawanHuni | `paket_mitra_kawanhuni/`, `paket_mitra_mobile/` | ✓✓ | `/partner/paket-mitra` | Pending |
| 55 | Panduan & Simulasi KPR Subsidi (FLPP / Tapera) | `panduan_simulasi_kpr_subsidi_flpp/` | ✓ | `/partner/panduan-simulasi-kpr-subsidi-flpp` | Pending |
| 56 | Pelacakan BPN | `pelacakan_bpn_mobile/` | ✓ | `/partner/pelacakan-bpn` | Pending |
| 57 | Pelacakan Proses BPN & Balik Nama Sertifikat | `pelacakan_proses_bpn_balik_nama_sertifikat/` | ✓ | `/partner/pelacakan-proses-bpn-balik-nama-sertifikat` | Pending |
| 58 | Pembukuan Arus Kas Pemilik Kost | `pembukuan_arus_kas_pemilik_kost/` | ✓ | `/partner/pembukuan-arus-kas-pemilik-kost` | Pending |
| 59 | Pembukuan Arus Kas Pemilik Mobile | `pembukuan_arus_kas_pemilik_mobile/` | ✓ | `/partner/pembukuan-arus-kas-pemilik` | Pending |
| 60 | Penagihan & Tunggakan Sewa | `penagihan_pengingat_tunggakan_sewa/` | ✓ | `/partner/penagihan-pengingat-tunggakan-sewa` | Pending |
| 61 | Penagihan Sewa | `penagihan_tunggakan_sewa_mobile/` | ✓ | `/partner/penagihan-tunggakan-sewa` | Pending |
| 62 | Pencairan Dana & Rekening Mitra | `pencairan_dana_rekening_mitra/`, `pencairan_dana_rekening_mitra_mobile/` | ✓✓ | `/partner/pencairan-dana-rekening-mitra` | Pending |
| 63 | Pengaturan Harga Dinamis | `pengaturan_harga_dinamis_tarif_durasi_sewa/` | — | `/partner/pengaturan-harga-dinamis-tarif-durasi-sewa` | Pending |
| 64 | Pengaturan Jam Survei & Ketersediaan Mitra | `pengaturan_jam_survei_ketersediaan_mitra/` | ✓ | `/partner/pengaturan-jam-survei-ketersediaan-mitra` | Pending |
| 65 | Pengaturan Rekening & Pajak | `pengaturan_rekening_pencairan_pajak_mitra/` | ✓ | `/partner/pengaturan-rekening-pencairan-pajak-mitra` | Pending |
| 66 | Pengaturan Slot Sorotan & Promo Mitra | `pengaturan_slot_sorotan_promo_mitra/` | ✓ | `/partner/pengaturan-slot-sorotan-promo-mitra` | Pending |
| 67 | Pengelolaan Dokumen Legal | `pengelolaan_dokumen_legal_mobile/` | ✓ | `/partner/pengelolaan-dokumen-legal` | Pending |
| 68 | Pengingat Pajak PBB & Masa Berlaku Legalitas | `pengingat_pajak_pbb_masa_berlaku_legalitas/` | ✓ | `/partner/pengingat-pajak-pbb-masa-berlaku-legalitas` | Pending |
| 69 | Pengingat PBB & Legalitas | `pengingat_pbb_legalitas_mobile/` | ✓ | `/partner/pengingat-pbb-legalitas` | Pending |
| 70 | Perjanjian Sewa & SPR Digital | `perjanjian_sewa_spr_digital_mobile/` | ✓ | `/partner/perjanjian-sewa-spr-digital` | Pending |
| 71 | Portal API & Webhook Mitra CRM | `portal_api_webhook_mitra_crm/` | ✓ | `/partner/portal-api-webhook-mitra-crm` | Pending |
| 72 | Promo & Diskon | `promo_diskon_unit_mobile/` | — | `/partner/promo-diskon-unit` | Pending |
| 73 | Prospek & Jadwal Survei | `prospek_jadwal_survei_mobile/` | ✓ | `/partner/prospek-jadwal-survei` | Pending |
| 74 | Pusat Balas Ulasan | `pusat_balas_ulasan_reputasi_properti/` | ✓ | `/partner/pusat-balas-ulasan-reputasi-properti` | Pending |
| 75 | Pusat Bukti Potong & Faktur Pajak Mitra | `pusat_bukti_potong_faktur_pajak_mitra/`, `pusat_bukti_potong_faktur_pajak_mitra_mobile/` | ✓✓ | `/partner/pusat-bukti-potong-faktur-pajak-mitra` | Pending |
| 76 | Rekap & Kepatuhan Pajak Sewa (PPh Final & PB1) | `rekap_kepatuhan_pajak_sewa_pph_final_pb1/` | ✓ | `/partner/rekap-kepatuhan-pajak-sewa-pph-final-pb1` | Pending |
| 77 | Rekap & Laporan Performa Tim | `rekap_laporan_performa_tim/` | ✓ | `/partner/rekap-laporan-performa-tim` | Pending |
| 78 | Rekap Pencairan | `rekap_pencairan_vendor_notaris_mobile/` | ✓ | `/partner/rekap-pencairan-vendor-notaris` | Pending |
| 79 | Rekap Pencairan Vendor & Notaris | `rekap_pendapatan_pencairan_vendor_notaris/` | ✓ | `/partner/rekap-pendapatan-pencairan-vendor-notaris` | Pending |
| 80 | Rekening & Pajak | `rekening_pajak_mitra_mobile/` | ✓ | `/partner/rekening-pajak-mitra` | Pending |
| 81 | Siaran Pengikut Mitra | `siaran_pengikut_mitra_mobile/` | — | `/partner/siaran-pengikut-mitra` | Pending |
| 82 | Siaran Update Unit ke Pengikut Mitra | `siaran_update_ke_pengikut_mitra/` | — | `/partner/siaran-update-ke-pengikut-mitra` | Pending |
| 83 | Simulator Kelayakan KPR & Pra-Skoring Bank | `simulator_kelayakan_kpr_pra_skoring_bank/` | ✓ | `/partner/simulator-kelayakan-kpr-pra-skoring-bank` | Pending |
| 84 | Sinkronisasi Kalender & OTA | `sinkronisasi_kalender_multi_kanal_ical/` | ✓ | `/partner/sinkronisasi-kalender-multi-kanal-ical` | Pending |
| 85 | Kalender & OTA | `sinkronisasi_kalender_multi_kanal_mobile/` | ✓ | `/partner/sinkronisasi-kalender-multi-kanal` | Pending |
| 86 | Sinkronisasi Kanal Pemasaran & Pelacak Link | `sinkronisasi_kanal_pemasaran_pelacak_link/` | ✓ | `/partner/sinkronisasi-kanal-pemasaran-pelacak-link` | Pending |
| 87 | Skor Kualitas Listing | `skor_kualitas_listing_mobile/` | ✓ | `/partner/skor-kualitas-listing` | Pending |
| 88 | Skor Kualitas & Pelatih Konversi Listing | `skor_kualitas_pelatih_konversi_listing/` | — | `/partner/skor-kualitas-pelatih-konversi-listing` | Pending |
| 89 | Slot Sorotan & Promo | `slot_sorotan_promo_mobile/` | ✓ | `/partner/slot-sorotan-promo` | Pending |
| 90 | SOP & Pelatihan Staf | `sop_pelatihan_staf_kawanhuni/` | ✓ | `/partner/sop-pelatihan-staf` | Pending |
| 91 | SOP Digital & Pelatihan Staf Lapangan | `sop_pelatihan_staf_lapangan_kawanhuni/` | ✓ | `/partner/sop-pelatihan-staf-lapangan` | Pending |
| 92 | Surat Perjanjian Sewa & SPR Digital | `surat_perjanjian_sewa_spr_digital/` | ✓ | `/partner/surat-perjanjian-sewa-spr-digital` | Pending |
| 93 | Tambah & Edit Properti | `tambah_edit_properti/`, `tambah_edit_properti_mobile/` | ✓✓ | `/partner/tambah-edit-properti` | Pending |
| 94 | Tipe Kamar & Unit | `tipe_kamar_unit_mobile/` | ✓ | `/partner/tipe-kamar-unit` | Pending |

### Agency & Team Management — 11 screens (5 desktop / 6 mobile) · Roles: agency_company/agent_sales

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Bagi Hasil Co-Broke | `bagi_hasil_komisi_co_broke_mobile/` | ✓ | `/agency/bagi-hasil-komisi-co-broke` | Pending |
| 2 | Bagi Hasil Komisi Co-Broke | `bagi_hasil_pencairan_komisi_co_broke/` | ✓ | `/agency/bagi-hasil-pencairan-komisi-co-broke` | Pending |
| 3 | CRM Pipeline Prospek Mitra | `crm_pipeline_prospek_follow_up/` | ✓ | `/agency/crm-pipeline-prospek-follow-up` | Pending |
| 4 | CRM Pipeline Prospek | `crm_pipeline_prospek_mobile/` | ✓ | `/agency/crm-pipeline-prospek` | Pending |
| 5 | Dashboard Kantor Agensi | `dashboard_kantor_agensi_mobile/` | ✓ | `/agency/dashboard-kantor-agensi` | Pending |
| 6 | Dashboard Kantor Agensi Properti | `dashboard_kantor_agensi_properti/` | ✓ | `/agency/dashboard-kantor-agensi-properti` | Pending |
| 7 | Laporan Performa Tim | `laporan_performa_tim_mobile/` | ✓ | `/agency/laporan-performa-tim` | Pending |
| 8 | Perbandingan Performa Cabang Mitra | `perbandingan_performa_cabang_klaster/` | ✓ | `/agency/perbandingan-performa-cabang-klaster` | Pending |
| 9 | Performa Cabang | `performa_cabang_klaster_mobile/` | ✓ | `/agency/performa-cabang-klaster` | Pending |
| 10 | Program Referral & Co-Broke Antar Agen | `program_referral_co_broke_antar_agen/` | ✓ | `/agency/program-referral-co-broke-antar-agen` | Pending |
| 11 | Referral & Co-Broke Agen | `referral_co_broke_agen_mobile/` | ✓ | `/agency/referral-co-broke-agen` | Pending |

### Agent & Field Sales — 14 screens (7 desktop / 7 mobile) · Roles: agent_sales/subordinate_sales

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Brosur Sales Kit | `brosur_sales_kit_mobile/` | ✓ | `/agent/brosur-sales-kit` | Pending |
| 2 | Brosur & Sales Kit Unit | `brosur_sales_kit_unit/` | ✓ | `/agent/brosur-sales-kit-unit` | Pending |
| 3 | Dashboard Agen & Sales | `dashboard_agen_sales/`, `dashboard_agen_sales_mobile/` | ✓✓ | `/agent/dashboard-agen-sales` | Pending |
| 4 | Mode Offline Sales | `mode_offline_sales_mobile/` | ✓ | `/agent/mode-offline-sales` | Pending |
| 5 | Mode Offline & Sinkronisasi Lapangan | `mode_offline_sinkronisasi_lapangan/` | ✓ | `/agent/mode-offline-sinkronisasi-lapangan` | Pending |
| 6 | Mode Presentasi Survei Klien | `mode_presentasi_survei_klien/` | ✓ | `/agent/mode-presentasi-survei-klien` | Pending |
| 7 | Mode Presentasi Survei | `mode_presentasi_survei_mobile/` | ✓ | `/agent/mode-presentasi-survei` | Pending |
| 8 | Portal Khusus Staf Sales Lapangan | `portal_khusus_staf_sales_lapangan/` | ✓ | `/agent/portal-khusus-staf-sales-lapangan` | Pending |
| 9 | Portal Sales Lapangan | `portal_sales_lapangan_mobile/` | ✓ | `/agent/portal-sales-lapangan` | Pending |
| 10 | Sertifikasi Agen | `sertifikasi_agen_mobile/` | ✓ | `/agent/sertifikasi-agen` | Pending |
| 11 | Ujian & Lencana Sertifikasi Agen | `ujian_lencana_sertifikasi_agen/`, `ujian_lencana_sertifikasi_agen_mobile/` | ✓✓ | `/agent/ujian-lencana-sertifikasi-agen` | Pending |
| 12 | Verifikasi Sertifikasi & Kode Etik Agen | `verifikasi_sertifikasi_kode_etik_agen/` | ✓ | `/agent/verifikasi-sertifikasi-kode-etik-agen` | Pending |

### Developer & Projects — 25 screens (11 desktop / 14 mobile) · Roles: developer_management

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Cicilan In-House Developer | `cicilan_in_house_developer_mobile/` | ✓ | `/developer/cicilan-in-house-developer` | Pending |
| 2 | Dashboard Developer & Akomodasi | `dashboard_developer_akomodasi_mobile/` | ✓ | `/developer/dashboard-developer-akomodasi` | Pending |
| 3 | Dashboard Developer & Pengelola Akomodasi | `dashboard_developer_pengelola_akomodasi/` | ✓ | `/developer/dashboard-developer-pengelola-akomodasi` | Pending |
| 4 | Event & Open House | `event_open_house_mobile/` | ✓ | `/developer/event-open-house` | Pending |
| 5 | Grup, MICE & Banquet | `grup_mice_banquet_mobile/` | ✓ | `/developer/grup-mice-banquet` | Pending |
| 6 | Hunian Tanggap Darurat | `hunian_tanggap_darurat_kawanhuni/` | ✓ | `/developer/hunian-tanggap-darurat` | Pending |
| 7 | Jadwal Akad Notaris | `jadwal_akad_notaris_mobile/` | ✓ | `/developer/jadwal-akad-notaris` | Pending |
| 8 | Kalender Jadwal Akad Notaris | `kalender_jadwal_akad_tanda_tangan_notaris/` | ✓ | `/developer/kalender-jadwal-akad-tanda-tangan-notaris` | Pending |
| 9 | Kalender Sewa Harian & Mingguan | `kalender_sewa_harian_mingguan/` | ✓ | `/developer/kalender-sewa-harian-mingguan` | Pending |
| 10 | Kalender Sewa Harian | `kalender_sewa_harian_mobile/` | ✓ | `/developer/kalender-sewa-harian` | Pending |
| 11 | Kepatuhan Pajak Daerah & Wajib Lapor Tamu | `kepatuhan_pajak_daerah_wajib_lapor_tamu/` | ✓ | `/developer/kepatuhan-pajak-daerah-wajib-lapor-tamu` | Pending |
| 12 | Manajemen Event, Open House & Akad Massal | `manajemen_event_open_house_akad_massal/` | ✓ | `/developer/manajemen-event-open-house-akad-massal` | Pending |
| 13 | Siteplan Kavling Developer | `manajemen_siteplan_kavling_blok_developer/` | ✓ | `/developer/manajemen-siteplan-kavling-blok-developer` | Pending |
| 14 | Pajak Daerah & Wajib Lapor | `pajak_daerah_wajib_lapor_mobile/` | ✓ | `/developer/pajak-daerah-wajib-lapor` | Pending |
| 15 | Parkir & EV Charging | `parkir_ev_charging_kawanhuni/` | ✓ | `/developer/parkir-ev-charging` | Pending |
| 16 | Pelacakan Progres Pembangunan & Termin Developer | `pelacakan_progres_pembangunan_termin_developer/` | ✓ | `/developer/pelacakan-progres-pembangunan-termin-developer` | Pending |
| 17 | Portal Cicilan In-House Developer | `portal_cicilan_in_house_developer/` | ✓ | `/developer/portal-cicilan-in-house-developer` | Pending |
| 18 | Portal Garansi & Retensi Bangunan | `portal_garansi_retensi_bangunan/`, `portal_garansi_retensi_bangunan_mobile/` | ✓— | `/developer/portal-garansi-retensi-bangunan` | Pending |
| 19 | Kontraktor & RAB | `portal_kontraktor_rab_mobile/` | ✓ | `/developer/portal-kontraktor-rab` | Pending |
| 20 | Portal Kontraktor, RAB & Termin | `portal_kontraktor_rab_termin/` | — | `/developer/portal-kontraktor-rab-termin` | Pending |
| 21 | Portal Manajemen Villa, Homestay & Wisata | `portal_manajemen_villa_homestay_wisata/` | ✓ | `/developer/portal-manajemen-villa-homestay-wisata` | Pending |
| 22 | Progres Pembangunan | `progres_pembangunan_mobile/` | ✓ | `/developer/progres-pembangunan` | Pending |
| 23 | Siteplan Kavling | `siteplan_kavling_developer_mobile/` | ✓ | `/developer/siteplan-kavling-developer` | Pending |
| 24 | Villa & Wisata | `villa_homestay_wisata_mobile/` | ✓ | `/developer/villa-homestay-wisata` | Pending |

### External Partner Roles — 16 screens (8 desktop / 8 mobile) · Roles: bank_kpr_analyst/notary_appraisal/vendor_technician

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Persetujuan Berkas KPR Bank | `alur_proses_persetujuan_berkas_kpr_bank/` | ✓ | `/partners-portal/alur-proses-persetujuan-berkas-kpr-bank` | Pending |
| 2 | Antrean Laporan Appraisal KJPP | `antrean_order_laporan_appraisal_kjpp/` | ✓ | `/partners-portal/antrean-order-laporan-appraisal-kjpp` | Pending |
| 3 | Booking Appraisal | `booking_appraisal_mobile/` | ✓ | `/partners-portal/booking-appraisal` | Pending |
| 4 | Booking Jasa Appraisal & Cek Fisik Properti | `booking_jasa_appraisal_cek_fisik_properti/` | ✓ | `/partners-portal/booking-jasa-appraisal-cek-fisik-properti` | Pending |
| 5 | Dashboard Mitra Notaris & Appraisal | `dashboard_mitra_notaris_appraisal/`, `dashboard_mitra_notaris_appraisal_mobile/` | ✓✓ | `/partners-portal/dashboard-mitra-notaris-appraisal` | Pending |
| 6 | Direktori & Booking Tukang / Vendor Lokal Terverifikasi | `direktori_booking_tukang_vendor_lokal_terverifikasi/` | ✓ | `/partners-portal/direktori-booking-tukang-vendor-lokal-terverifikasi` | Pending |
| 7 | Jadwal Kerja & Tagihan Vendor | `jadwal_kerja_tagihan_vendor/` | ✓ | `/partners-portal/jadwal-kerja-tagihan-vendor` | Pending |
| 8 | Jadwal & Tagihan Vendor | `jadwal_tagihan_vendor_mobile/` | ✓ | `/partners-portal/jadwal-tagihan-vendor` | Pending |
| 9 | Katalog Jasa Vendor | `katalog_layanan_vendor_mobile/` | ✓ | `/partners-portal/katalog-layanan-vendor` | Pending |
| 10 | Katalog Layanan & Tarif Vendor | `manajemen_katalog_layanan_tarif_vendor/` | ✓ | `/partners-portal/manajemen-katalog-layanan-tarif-vendor` | Pending |
| 11 | Mitra Bank: Analis KPR Mobile | `mitra_bank_analis_kpr_mobile/` | — | `/partners-portal/mitra-bank-analis-kpr` | Pending |
| 12 | Mitra Bank: Portal Analis KPR | `mitra_bank_portal_analis_kpr/` | ✓ | `/partners-portal/mitra-bank-portal-analis-kpr` | Pending |
| 13 | Antrean Appraisal KJPP | `order_laporan_appraisal_kjpp_mobile/` | ✓ | `/partners-portal/order-laporan-appraisal-kjpp` | Pending |
| 14 | Verifikasi KPR Bank | `proses_berkas_kpr_bank_mobile/` | — | `/partners-portal/proses-berkas-kpr-bank` | Pending |
| 15 | Tukang & Vendor | `tukang_vendor_mobile/` | ✓ | `/partners-portal/tukang-vendor` | Pending |

### Resident & Tenant Portal — 43 screens (25 desktop / 18 mobile) · Roles: active_tenant

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Agenda Komunitas & Iuran Acara Kawasan | `agenda_komunitas_iuran_acara_kawasan/`, `agenda_komunitas_iuran_acara_kawasan_mobile/` | —✓ | `/resident/agenda-komunitas-iuran-acara-kawasan` | Pending |
| 2 | Akses Darurat & SOS Penghuni Kost | `akses_darurat_sos_penghuni/`, `akses_darurat_sos_penghuni_mobile/` | ✓✓ | `/resident/akses-darurat-sos-penghuni` | Pending |
| 3 | Akses Gerbang QR & Log Tamu Penghuni Kost | `akses_gerbang_qr_log_tamu_penghuni_kost/` | ✓ | `/resident/akses-gerbang-qr-log-tamu-penghuni-kost` | Pending |
| 4 | Akses Gerbang QR & Tamu | `akses_gerbang_qr_tamu_mobile/` | ✓ | `/resident/akses-gerbang-qr-tamu` | Pending |
| 5 | Aktivasi Utilitas, Wi-Fi ISP & Pindah Alamat Penghuni | `aktivasi_utilitas_isp_baru_penghuni_kawanhuni/` | ✓ | `/resident/aktivasi-utilitas-isp-baru-penghuni` | Pending |
| 6 | Aktivasi Utilitas & ISP | `aktivasi_utilitas_isp_kawanhuni/` | ✓ | `/resident/aktivasi-utilitas-isp` | Pending |
| 7 | Audit Hunian Ramah Lansia & Disabilitas | `audit_hunian_ramah_lansia_disabilitas/` | ✓ | `/resident/audit-hunian-ramah-lansia-disabilitas` | Pending |
| 8 | Beranda Penghuni Aktif | `beranda_penghuni_aktif/`, `beranda_penghuni_aktif_mobile/` | ✓✓ | `/resident/beranda-penghuni-aktif` | Pending |
| 9 | Buku Kas Paguyuban Cluster — Mobile | `buku_kas_paguyuban_cluster_mobile/` | ✓ | `/resident/buku-kas-paguyuban-cluster` | Pending |
| 10 | Buku Kas Paguyuban Cluster | `buku_kas_paguyuban_rt_cluster/` | ✓ | `/resident/buku-kas-paguyuban-rt-cluster` | Pending |
| 11 | Check-In Tamu | `check_in_tamu_mobile/` | ✓ | `/resident/check-in-tamu` | Pending |
| 12 | Estate & P3SRS | `estate_management_p3srs_mobile/` | ✓ | `/resident/estate-management-p3srs` | Pending |
| 13 | Formulir Check-In Digital Tamu Menginap | `formulir_check_in_digital_tamu_menginap/` | ✓ | `/resident/formulir-check-in-digital-tamu-menginap` | Pending |
| 14 | Inventaris & Perawatan Aset | `inventaris_aset_kamar_perawatan_berkala/` | ✓ | `/resident/inventaris-aset-kamar-perawatan-berkala` | Pending |
| 15 | Jadwal Pembersihan & Layanan Tambahan (Add-On Kost) | `jadwal_pembersihan_layanan_tambahan_add_on_kost/` | ✓ | `/resident/jadwal-pembersihan-layanan-tambahan-add-on-kost` | Pending |
| 16 | Katalog Perks & Promo Merchant Penghuni | `katalog_perks_promo_merchant_sekitar_kawanhuni/` | ✓ | `/resident/katalog-perks-promo-merchant-sekitar` | Pending |
| 17 | Langganan Laundry & Katering Penghuni | `langganan_laundry_katering_penghuni/`, `langganan_laundry_katering_penghuni_mobile/` | ✓— | `/resident/langganan-laundry-katering-penghuni` | Pending |
| 18 | Manajemen Parkir & Stasiun EV Charging | `manajemen_parkir_komersial_ev_charging_kawanhuni/` | ✓ | `/resident/manajemen-parkir-komersial-ev-charging` | Pending |
| 19 | Interior & Smart Home | `paket_interior_furnishing_kawanhuni/` | ✓ | `/resident/paket-interior-furnishing` | Pending |
| 20 | Paket Interior, Furnishing & Smart Home | `paket_interior_furnishing_smart_home_kawanhuni/` | ✓ | `/resident/paket-interior-furnishing-smart-home` | Pending |
| 21 | Papan Pengumuman & Tata Tertib Kost | `papan_pengumuman_tata_tertib_kost/` | ✓ | `/resident/papan-pengumuman-tata-tertib-kost` | Pending |
| 22 | Pengelolaan IPL & Fasilitas Warga Cluster | `pengelolaan_ipl_fasilitas_warga_cluster/`, `pengelolaan_ipl_fasilitas_warga_cluster_mobile/` | ✓✓ | `/resident/pengelolaan-ipl-fasilitas-warga-cluster` | Pending |
| 23 | Perks & Promo | `perks_promo_merchant_kawanhuni/` | ✓ | `/resident/perks-promo-merchant` | Pending |
| 24 | Perpanjangan & Pindah Kamar | `perpanjangan_pindah_kamar_mobile/` | ✓ | `/resident/perpanjangan-pindah-kamar` | Pending |
| 25 | Perpanjangan Sewa Otomatis & Pindah Kamar | `perpanjangan_sewa_otomatis_pindah_kamar/` | ✓ | `/resident/perpanjangan-sewa-otomatis-pindah-kamar` | Pending |
| 26 | Portal Estate Management & P3SRS | `portal_estate_management_p3srs/` | ✓ | `/resident/portal-estate-management-p3srs` | Pending |
| 27 | Portal Penghuni Aktif | `portal_penghuni_aktif/`, `portal_penghuni_aktif_mobile/` | ✓✓ | `/resident/portal-penghuni-aktif` | Pending |
| 28 | Reservasi Fasilitas | `reservasi_fasilitas_bersama_kawanhuni/` | — | `/resident/reservasi-fasilitas-bersama` | Pending |
| 29 | Reservasi Fasilitas Bersama & Coworking Coliving | `reservasi_fasilitas_bersama_shared_amenity_kawanhuni/` | ✓ | `/resident/reservasi-fasilitas-bersama-shared-amenity` | Pending |
| 30 | Riwayat Servis AC & Inventaris Aset Kamar | `riwayat_servis_ac_inventaris_aset_kamar/` | ✓ | `/resident/riwayat-servis-ac-inventaris-aset-kamar` | Pending |
| 31 | Servis & Aset Kamar | `servis_aset_kamar_mobile/` | ✓ | `/resident/servis-aset-kamar` | Pending |
| 32 | Tiket Keluhan Kost | `tiket_keluhan_kost_mobile/` | ✓ | `/resident/tiket-keluhan-kost` | Pending |
| 33 | Tiket Keluhan & Perbaikan Penghuni Kost | `tiket_keluhan_perbaikan_penghuni_kost/` | ✓ | `/resident/tiket-keluhan-perbaikan-penghuni-kost` | Pending |
| 34 | e-KYC Penyewa | `verifikasi_e_kyc_penyewa_mobile/` | ✓ | `/resident/verifikasi-e-kyc-penyewa` | Pending |
| 35 | Verifikasi e-KYC & Skor Kelayakan Penyewa | `verifikasi_e_kyc_skor_kelayakan_penyewa/` | ✓ | `/resident/verifikasi-e-kyc-skor-kelayakan-penyewa` | Pending |
| 36 | Wajib Lapor Penghuni & Tamu RT/RW 1x24 Jam | `wajib_lapor_penghuni_tamu_rt_rw_1x24_jam/` | ✓ | `/resident/wajib-lapor-penghuni-tamu-rt-rw-1x24-jam` | Pending |
| 37 | Wajib Lapor RT/RW | `wajib_lapor_rt_rw_mobile/` | ✓ | `/resident/wajib-lapor-rt-rw` | Pending |

### Kost & Property Operations — 35 screens (17 desktop / 18 mobile) · Roles: kost_caretaker/owner_individual

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Concierge, Bellboy & Lost and Found | `concierge_bellboy_lost_and_found_kawanhuni/` | ✓ | `/partner/ops/concierge-bellboy-lost-and-found` | Pending |
| 2 | Concierge & Lost and Found | `concierge_lost_and_found_kawanhuni/` | ✓ | `/partner/ops/concierge-lost-and-found` | Pending |
| 3 | Daftar Tunggu Kamar Kost Penuh (Waitlist) | `daftar_tunggu_kamar_kost_penuh_waitlist/` | ✓ | `/partner/ops/daftar-tunggu-kamar-kost-penuh-waitlist` | Pending |
| 4 | Daftar Tunggu Kost | `daftar_tunggu_kost_mobile/` | ✓ | `/partner/ops/daftar-tunggu-kost` | Pending |
| 5 | Jadwal Shift Kost | `jadwal_shift_penjaga_kost_mobile/` | ✓ | `/partner/ops/jadwal-shift-penjaga-kost` | Pending |
| 6 | Komplain & Perbaikan Mitra Mobile | `komplain_perbaikan_mitra_mobile/` | ✓ | `/partner/ops/komplain-perbaikan-mitra` | Pending |
| 7 | Komplain & SLA | `komplain_sla_penghuni_mobile/` | ✓ | `/partner/ops/komplain-sla-penghuni` | Pending |
| 8 | Kontrol Kunci Pintar & IoT Kamar | `kontrol_kunci_pintar_iot_kamar/`, `kontrol_kunci_pintar_iot_kamar_mobile/` | —✓ | `/partner/ops/kontrol-kunci-pintar-iot-kamar` | Pending |
| 9 | Kontrol Smart Lock & Akses Kamar IoT | `kontrol_smart_lock_akses_kamar_iot/` | ✓ | `/partner/ops/kontrol-smart-lock-akses-kamar-iot` | Pending |
| 10 | Kotak Masuk Komplain & Perbaikan Mitra | `kotak_masuk_komplain_perbaikan_mitra/` | ✓ | `/partner/ops/kotak-masuk-komplain-perbaikan-mitra` | Pending |
| 11 | Laporan Survei Fisik | `laporan_survei_fisik_mobile/` | ✓ | `/partner/ops/laporan-survei-fisik` | Pending |
| 12 | Laporan & Verifikasi Survei Fisik Lapangan | `laporan_verifikasi_survei_fisik_lapangan/` | ✓ | `/partner/ops/laporan-verifikasi-survei-fisik-lapangan` | Pending |
| 13 | Log Penjaga Kost & Titipan Paket Penghuni | `log_penjaga_kost_titipan_paket_penghuni/` | ✓ | `/partner/ops/log-penjaga-kost-titipan-paket-penghuni` | Pending |
| 14 | Log Penjaga & Paket | `log_penjaga_paket_mobile/` | ✓ | `/partner/ops/log-penjaga-paket` | Pending |
| 15 | Manajemen Bandwidth Wi-Fi Kost — KawanHuni Mitra | `manajemen_bandwidth_voucher_wi_fi_kost/` | ✓ | `/partner/ops/manajemen-bandwidth-voucher-wi-fi-kost` | Pending |
| 16 | Manajemen Grup, MICE & Banquet Hotel | `manajemen_grup_mice_banquet_hotel/` | ✓ | `/partner/ops/manajemen-grup-mice-banquet-hotel` | Pending |
| 17 | Manajemen Jadwal Shift Penjaga Kost | `manajemen_jadwal_shift_penjaga_kost/` | ✓ | `/partner/ops/manajemen-jadwal-shift-penjaga-kost` | Pending |
| 18 | Manajemen Komplain & SLA Penghuni | `manajemen_komplain_sla_penghuni/` | ✓ | `/partner/ops/manajemen-komplain-sla-penghuni` | Pending |
| 19 | Manajemen Tagihan Listrik, Air & Utilitas Kost | `manajemen_tagihan_listrik_air_utilitas_kost/` | ✓ | `/partner/ops/manajemen-tagihan-listrik-air-utilitas-kost` | Pending |
| 20 | Manajemen Bandwidth Wi-Fi Kost — Mobile | `manajemen_wi_fi_kost_mobile/` | ✓ | `/partner/ops/manajemen-wi-fi-kost` | Pending |
| 21 | Mitra Vendor: Order Jasa Mobile | `mitra_vendor_order_jasa_mobile/` | ✓ | `/partner/ops/mitra-vendor-order-jasa` | Pending |
| 22 | Mitra Vendor: Order Jasa & Teknisi | `mitra_vendor_order_jasa_teknisi/` | ✓ | `/partner/ops/mitra-vendor-order-jasa-teknisi` | Pending |
| 23 | Pembersihan & Add-On Kost | `pembersihan_add_on_kost_mobile/` | ✓ | `/partner/ops/pembersihan-add-on-kost` | Pending |
| 24 | Pengumuman Kost | `pengumuman_kost_mobile/` | ✓ | `/partner/ops/pengumuman-kost` | Pending |
| 25 | Penjaga Kost | `penjaga_kost_mobile/` | ✓ | `/partner/ops/penjaga-kost` | Pending |
| 26 | Penjaga Kost: Operasional & Check-In | `penjaga_kost_operasional_check_in/` | ✓ | `/partner/ops/penjaga-kost-operasional-check-in` | Pending |
| 27 | Penjaga Kost: Operasional Mobile | `penjaga_kost_operasional_mobile/` | — | `/partner/ops/penjaga-kost-operasional` | Pending |
| 28 | Penugasan Teknisi | `penugasan_teknisi_mobile/` | ✓ | `/partner/ops/penugasan-teknisi` | Pending |
| 29 | Penugasan Teknisi & Vendor Perbaikan | `penugasan_teknisi_vendor_perbaikan/` | ✓ | `/partner/ops/penugasan-teknisi-vendor-perbaikan` | Pending |
| 30 | Rekap & Penagihan Utilitas Kamar Kost | `rekap_penagihan_utilitas_kost/` | ✓ | `/partner/ops/rekap-penagihan-utilitas-kost` | Pending |
| 31 | Utilitas Kost | `rekap_utilitas_kost_mobile/` | ✓ | `/partner/ops/rekap-utilitas-kost` | Pending |
| 32 | Smart Lock IoT | `smart_lock_iot_mobile/` | ✓ | `/partner/ops/smart-lock-iot` | Pending |
| 33 | Tampilan Penjaga & Pengelola Lapangan Kost | `tampilan_penjaga_pengelola_lapangan_kost/` | ✓ | `/partner/ops/tampilan-penjaga-pengelola-lapangan-kost` | Pending |
| 34 | Utilitas & Meteran Kost | `utilitas_meteran_kost_mobile/` | ✓ | `/partner/ops/utilitas-meteran-kost` | Pending |

### Hotel PMS & Hospitality — 16 screens (8 desktop / 8 mobile) · Roles: hotel roles

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Channel Manager OTA | `channel_manager_ota_mobile/` | ✓ | `/pms/channel-manager-ota` | Pending |
| 2 | Channel Manager & Sinkronisasi OTA | `channel_manager_sinkronisasi_ota/` | ✓ | `/pms/channel-manager-sinkronisasi-ota` | Pending |
| 3 | Dasbor Owner Hotel & Laporan USALI | `dasbor_owner_hotel_laporan_usali_kawanhuni/` | ✓ | `/pms/dasbor-owner-hotel-laporan-usali` | Pending |
| 4 | Dasbor Owner Hotel USALI | `dasbor_owner_hotel_usali_kawanhuni/` | ✓ | `/pms/dasbor-owner-hotel-usali` | Pending |
| 5 | Direct Booking Engine Hotel | `direct_booking_engine_hotel_kawanhuni/` | ✓ | `/pms/direct-booking-engine-hotel` | Pending |
| 6 | Direct Booking Hotel | `direct_booking_hotel_kawanhuni/` | ✓ | `/pms/direct-booking-hotel` | Pending |
| 7 | Dynamic Pricing & Rate Plans Hotel | `dynamic_pricing_rate_plans_hotel/` | ✓ | `/pms/dynamic-pricing-rate-plans-hotel` | Pending |
| 8 | Dynamic Pricing & Rate Plans | `dynamic_pricing_rate_plans_mobile/` | ✓ | `/pms/dynamic-pricing-rate-plans` | Pending |
| 9 | Front Desk & Room Rack Hotel | `front_desk_room_rack_hotel/`, `front_desk_room_rack_hotel_mobile/` | —✓ | `/pms/front-desk-room-rack-hotel` | Pending |
| 10 | Guest Folio & Night Audit | `guest_folio_night_audit_mobile/` | ✓ | `/pms/guest-folio-night-audit` | Pending |
| 11 | Guest Folio, POS & Night Audit Hotel | `guest_folio_pos_night_audit_hotel/` | ✓ | `/pms/guest-folio-pos-night-audit-hotel` | Pending |
| 12 | Housekeeping & Status Kamar Hotel | `housekeeping_status_kamar_hotel/` | ✓ | `/pms/housekeeping-status-kamar-hotel` | Pending |
| 13 | Housekeeping Kamar | `housekeeping_status_kamar_mobile/` | ✓ | `/pms/housekeeping-status-kamar` | Pending |
| 14 | POS Resto, Minibar & Room Service Hotel | `pos_resto_minibar_room_service_hotel_kawanhuni/` | ✓ | `/pms/pos-resto-minibar-room-service-hotel` | Pending |
| 15 | POS Resto & Room Service | `pos_resto_room_service_kawanhuni/` | ✓ | `/pms/pos-resto-room-service` | Pending |

### Commercial, B2B & Facilities — 29 screens (15 desktop / 14 mobile) · Roles: b2b/facility roles

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Audit K3 & SLF | `audit_kepatuhan_k3_slf_kawanhuni/` | ✓ | `/b2b/audit-kepatuhan-k3-slf` | Pending |
| 2 | Audit Kepatuhan K3, Damkar & SLF Gedung | `audit_kepatuhan_k3_slf_proteksi_kebakaran_kawanhuni/` | ✓ | `/b2b/audit-kepatuhan-k3-slf-proteksi-kebakaran` | Pending |
| 3 | Bursa Karier | `bursa_karier_ekosistem_kawanhuni/` | ✓ | `/b2b/bursa-karier-ekosistem` | Pending |
| 4 | Bursa Karier Properti & Hospitality | `bursa_karier_properti_hospitality_kawanhuni/` | ✓ | `/b2b/bursa-karier-properti-hospitality` | Pending |
| 5 | Direktori Hunian Tanggap Darurat & Bencana | `direktori_hunian_tanggap_darurat_cek_struktur_kawanhuni/` | ✓ | `/b2b/direktori-hunian-tanggap-darurat-cek-struktur` | Pending |
| 6 | Gudang & Kawasan Industri | `gudang_kawasan_industri_kawanhuni/` | ✓ | `/b2b/gudang-kawasan-industri` | Pending |
| 7 | Hub Hunian Mahasiswa & Kampus Sulawesi | `hub_hunian_mahasiswa_kampus_sulawesi_kawanhuni/` | — | `/b2b/hub-hunian-mahasiswa-kampus-sulawesi` | Pending |
| 8 | Hunian Mahasiswa | `hub_hunian_mahasiswa_kawanhuni/` | ✓ | `/b2b/hub-hunian-mahasiswa` | Pending |
| 9 | Hunian Korporat B2B | `hunian_korporat_b2b_mobile/` | ✓ | `/b2b/hunian-korporat-b2b` | Pending |
| 10 | Kerjasama B2B & Kampus | `kerja_sama_korporasi_kampus_mobile/` | ✓ | `/b2b/kerja-sama-korporasi-kampus` | Pending |
| 11 | Lahan & Kavling | `lahan_kebun_kavling_kawanhuni/` | ✓ | `/b2b/lahan-kebun-kavling` | Pending |
| 12 | CMMS & Utilitas Gedung | `pemeliharaan_gedung_cmms_mobile/` | ✓ | `/b2b/pemeliharaan-gedung-cmms` | Pending |
| 13 | Pemeliharaan Gedung & Utilitas (CMMS) | `pemeliharaan_gedung_utilitas_cmms/` | ✓ | `/b2b/pemeliharaan-gedung-utilitas-cmms` | Pending |
| 14 | Belanja Amenitas B2B | `pengadaan_amenitas_b2b_kawanhuni/` | ✓ | `/b2b/pengadaan-amenitas-b2b` | Pending |
| 15 | Portal Gudang, Kawasan Industri & Lahan Komersial | `portal_gudang_kawasan_industri_lahan_komersial_kawanhuni/` | ✓ | `/b2b/portal-gudang-kawasan-industri-lahan-komersial` | Pending |
| 16 | Portal Hunian Korporat & Sewa Borongan (B2B) | `portal_hunian_korporat_sewa_borongan_b2b/` | ✓ | `/b2b/portal-hunian-korporat-sewa-borongan-b2b` | Pending |
| 17 | Portal Kerjasama Korporasi & Kampus | `portal_kerja_sama_korporasi_kampus/` | ✓ | `/b2b/portal-kerja-sama-korporasi-kampus` | Pending |
| 18 | Portal Lahan, Kebun, Tambak & Kavling | `portal_lahan_kebun_tambak_tanah_kavling_kawanhuni/` | ✓ | `/b2b/portal-lahan-kebun-tambak-tanah-kavling` | Pending |
| 19 | Portal Pengadaan Amenitas & Perlengkapan B2B | `portal_pengadaan_amenitas_material_b2b_kawanhuni/` | ✓ | `/b2b/portal-pengadaan-amenitas-material-b2b` | Pending |
| 20 | Portal Pengiklan Brand Eksternal | `portal_pengiklan_brand_eksternal/`, `portal_pengiklan_brand_eksternal_mobile/` | ✓✓ | `/b2b/portal-pengiklan-brand-eksternal` | Pending |
| 21 | Portal Pos Satpam & Patroli Cluster | `portal_pos_satpam_patroli_cluster_kawanhuni/` | ✓ | `/b2b/portal-pos-satpam-patroli-cluster` | Pending |
| 22 | Portal Properti Komersial, Ruko & Coworking | `portal_properti_komersial_ruko_coworking/` | ✓ | `/b2b/portal-properti-komersial-ruko-coworking` | Pending |
| 23 | Portal Sewa Korporasi & Ekspatriat | `portal_sewa_korporasi_ekspatriat/`, `portal_sewa_korporasi_ekspatriat_mobile/` | —— | `/b2b/portal-sewa-korporasi-ekspatriat` | Pending |
| 24 | Portal Tender & RFP Vendor Kontraktor Gedung | `portal_tender_perbandingan_penawaran_vendor_rfp_kawanhuni/` | ✓ | `/b2b/portal-tender-perbandingan-penawaran-vendor-rfp` | Pending |
| 25 | Tender & RFP Vendor | `portal_tender_rfp_vendor_kawanhuni/` | ✓ | `/b2b/portal-tender-rfp-vendor` | Pending |
| 26 | Pos Satpam & Patroli | `pos_satpam_patroli_kawanhuni/` | ✓ | `/b2b/pos-satpam-patroli` | Pending |
| 27 | Komersial & Coworking | `properti_komersial_coworking_mobile/` | ✓ | `/b2b/properti-komersial-coworking` | Pending |

### Ecosystem, AI & Services Directory — 32 screens (16 desktop / 16 mobile) · Roles: multi/guest

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Afiliasi & Kreator | `afiliasi_kreator_konten_mobile/` | ✓ | `/afiliasi-kreator-konten` | Pending |
| 2 | AI Perapi Foto & Deskripsi Listing | `ai_perapi_foto_deskripsi_listing/` | — | `/ai-perapi-foto-deskripsi-listing` | Pending |
| 3 | AI Perapi Foto & Deskripsi | `ai_perapi_foto_deskripsi_mobile/` | — | `/ai-perapi-foto-deskripsi` | Pending |
| 4 | App Index Ekosistem | `app_index_ekosistem_mobile/` | ✓ | `/app-index-ekosistem` | Pending |
| 5 | Armada Pindahan | `armada_pindahan_mobile/` | ✓ | `/armada-pindahan` | Pending |
| 6 | Asisten AI Hunian | `asisten_ai_kawanhuni_kawanhuni/` | ✓ | `/asisten-ai` | Pending |
| 7 | Asisten AI Pencari Hunian | `asisten_ai_pencari_hunian/`, `asisten_ai_pencari_hunian_mobile/` | ✓— | `/asisten-ai-pencari-hunian` | Pending |
| 8 | Asisten AI Pencari Hunian & Konsultan KPR | `asisten_ai_pencari_hunian_konsultan_kpr_kawanhuni/` | — | `/asisten-ai-pencari-hunian-konsultan-kpr` | Pending |
| 9 | Brankas Dokumen & Arsip Kuitansi Tahunan | `brankas_dokumen_arsip_kuitansi_tahunan/` | ✓ | `/brankas-dokumen-arsip-kuitansi-tahunan` | Pending |
| 10 | Brankas Dokumen | `brankas_dokumen_mobile/` | ✓ | `/brankas-dokumen` | Pending |
| 11 | Direktori Layanan Pendukung (Notaris/PPAT & Jasa Pindahan) | `direktori_layanan_pendukung_notaris_ppat_jasa_pindahan/` | ✓ | `/direktori-layanan-pendukung-notaris-ppat-jasa-pindahan` | Pending |
| 12 | Direktori Notaris & Pindahan | `direktori_notaris_pindahan_mobile/` | ✓ | `/direktori-notaris-pindahan` | Pending |
| 13 | Direktori & Peta Situs Ekosistem KawanHuni | `direktori_peta_situs_ekosistem_kawanhuni/` | ✓ | `/direktori-peta-situs-ekosistem` | Pending |
| 14 | Energi & Hunian Hijau | `energi_hunian_hijau_mobile/` | ✓ | `/energi-hunian-hijau` | Pending |
| 15 | Forum Warga & Barang Pindahan | `forum_warga_barang_pindahan/` | ✓ | `/forum-warga-barang-pindahan` | Pending |
| 16 | Forum Warga & Preloved | `forum_warga_preloved_mobile/` | ✓ | `/forum-warga-preloved` | Pending |
| 17 | Katalog & Jadwal Lelang Aset Bank / KPKNL | `katalog_jadwal_lelang_aset_bank_kpknl/` | ✓ | `/katalog-jadwal-lelang-aset-bank-kpknl` | Pending |
| 18 | Katalog Lelang KPKNL | `katalog_lelang_kpknl_mobile/` | ✓ | `/katalog-lelang-kpknl` | Pending |
| 19 | Pelacakan Energi & Lencana Hunian Hijau | `pelacakan_energi_lencana_hunian_hijau/` | ✓ | `/pelacakan-energi-lencana-hunian-hijau` | Pending |
| 20 | Pemesanan Armada Pindahan & Logistik | `pemesanan_armada_pindahan_logistik/` | ✓ | `/pemesanan-armada-pindahan-logistik` | Pending |
| 21 | Portal Afiliasi & Kreator Konten Properti | `portal_afiliasi_kreator_konten/` | ✓ | `/portal-afiliasi-kreator-konten` | Pending |
| 22 | Profil Mitra — PT Celebes Karya Hunian \| KawanHuni | `profil_mitra_pt_celebes_karya_hunian_kawanhuni/` | ✓ | `/profil-mitra-pt-celebes-karya-hunian` | Pending |
| 23 | Profil Publik Mitra | `profil_publik_mitra_mobile/` | ✓ | `/profil-publik-mitra` | Pending |
| 24 | Pusat Direktori Fitur Ekosistem | `pusat_direktori_fitur_kawanhuni/`, `pusat_direktori_fitur_mobile/` | ✓✓ | `/pusat-direktori-fitur` | Pending |
| 25 | Pusat Keamanan | `pusat_keamanan_mobile/` | ✓ | `/pusat-keamanan` | Pending |
| 26 | Pusat Keamanan & Pelaporan Penipuan | `pusat_keamanan_pelaporan_penipuan/` | ✓ | `/pusat-keamanan-pelaporan-penipuan` | Pending |
| 27 | Pusat Privasi & Pelindungan Data Pribadi (UU PDP) | `pusat_privasi_pelindungan_data_pribadi_uu_pdp/` | ✓ | `/pusat-privasi-pelindungan-data-pribadi-uu-pdp` | Pending |
| 28 | Pusat Privasi UU PDP | `pusat_privasi_uu_pdp_mobile/` | ✓ | `/pusat-privasi-uu-pdp` | Pending |
| 29 | Riwayat Aktivitas | `riwayat_aktivitas_mobile/` | ✓ | `/riwayat-aktivitas` | Pending |
| 30 | Riwayat Aktivitas Pengguna | `riwayat_aktivitas_pengguna/` | ✓ | `/riwayat-aktivitas-pengguna` | Pending |

### Admin Central Panel — 27 screens (14 desktop / 13 mobile) · Roles: admin

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Admin: Backup & Pemulihan Data | `admin_backup_pemulihan_data/` | ✓ | `/admin/admin-backup-pemulihan-data` | Pending |
| 2 | Admin Broadcast & Pengumuman Sistem | `admin_broadcast_pengumuman_kampanye/` | ✓ | `/admin/admin-broadcast-pengumuman-kampanye` | Pending |
| 3 | Admin Broadcast | `admin_broadcast_pengumuman_mobile/` | ✓ | `/admin/admin-broadcast-pengumuman` | Pending |
| 4 | Admin Kurasi Banner & Listing Unggulan | `admin_kurasi_banner_properti_unggulan/` | ✓ | `/admin/admin-kurasi-banner-properti-unggulan` | Pending |
| 5 | Kurasi Banner | `admin_kurasi_banner_unggulan_mobile/` | ✓ | `/admin/admin-kurasi-banner-unggulan` | Pending |
| 6 | Admin Manajemen Wilayah & Zonasi | `admin_manajemen_wilayah_peta_zonasi/` | ✓ | `/admin/admin-manajemen-wilayah-peta-zonasi` | Pending |
| 7 | Monitoring API | `admin_monitoring_api_webhook_mobile/` | ✓ | `/admin/admin-monitoring-api-webhook` | Pending |
| 8 | Admin: Paket & Promosi | `admin_paket_promosi_mobile/` | ✓ | `/admin/admin-paket-promosi` | Pending |
| 9 | Admin Monitoring API & Webhook | `admin_pemantauan_kesehatan_api_webhook/` | ✓ | `/admin/admin-pemantauan-kesehatan-api-webhook` | Pending |
| 10 | Admin: Pengelolaan Dokumen Legal | `admin_pengelolaan_dokumen_legal/` | ✓ | `/admin/admin-pengelolaan-dokumen-legal` | Pending |
| 11 | Admin: SEO & Metadata Halaman | `admin_seo_metadata_halaman/` | ✓ | `/admin/admin-seo-metadata-halaman` | Pending |
| 12 | Admin: Verifikasi | `admin_verifikasi_mobile/` | ✓ | `/admin/admin-verifikasi` | Pending |
| 13 | Admin: Verifikasi Pembayaran | `admin_verifikasi_pembayaran/` | ✓ | `/admin/admin-verifikasi-pembayaran` | Pending |
| 14 | Wilayah & Zonasi | `admin_wilayah_zonasi_mobile/` | ✓ | `/admin/admin-wilayah-zonasi` | Pending |
| 15 | Analitik & Konten Admin | `analitik_konten_admin_mobile/` | ✓ | `/admin/analitik-konten-admin` | Pending |
| 16 | Analitik & Manajemen Konten — Admin KawanHuni | `analitik_manajemen_konten_admin_kawanhuni/` | ✓ | `/admin/analitik-manajemen-konten-admin` | Pending |
| 17 | Backup & Pemulihan Data | `backup_pemulihan_data_mobile/` | ✓ | `/admin/backup-pemulihan-data` | Pending |
| 18 | Hak Akses Admin Berdasarkan Jabatan | `hak_akses_admin_berdasarkan_jabatan/` | ✓ | `/admin/hak-akses-admin-berdasarkan-jabatan` | Pending |
| 19 | Hak Akses Admin | `hak_akses_admin_mobile/` | ✓ | `/admin/hak-akses-admin` | Pending |
| 20 | Kurator: Moderasi Listing Mobile | `kurator_moderasi_listing_mobile/` | ✓ | `/admin/kurator-moderasi-listing` | Pending |
| 21 | Kurator: Moderasi & Verifikasi Listing | `kurator_moderasi_verifikasi_listing/` | ✓ | `/admin/kurator-moderasi-verifikasi-listing` | Pending |
| 22 | Panel Admin Terpusat | `panel_admin_terpusat_mobile/` | ✓ | `/admin/panel-admin-terpusat` | Pending |
| 23 | Panel Administrasi Terpusat | `panel_administrasi_terpusat/` | ✓ | `/admin/panel-administrasi-terpusat` | Pending |
| 24 | Pengaturan Paket & Promosi — Admin KawanHuni | `pengaturan_paket_promosi_admin_kawanhuni/` | ✓ | `/admin/pengaturan-paket-promosi-admin` | Pending |
| 25 | SEO & Metadata Halaman | `seo_metadata_halaman_mobile/` | ✓ | `/admin/seo-metadata-halaman` | Pending |
| 26 | Verifikasi Mitra & Properti — Admin KawanHuni | `verifikasi_mitra_properti_admin_kawanhuni/` | ✓ | `/admin/verifikasi-mitra-properti-admin` | Pending |
| 27 | Verifikasi Pembayaran | `verifikasi_pembayaran_mobile/` | ✓ | `/admin/verifikasi-pembayaran` | Pending |

### Super Admin & Platform Governance — 14 screens (7 desktop / 7 mobile) · Roles: super_admin

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Mediasi Sengketa Admin | `mediasi_sengketa_escrow_admin_mobile/` | ✓ | `/super-admin/mediasi-sengketa-escrow-admin` | Pending |
| 2 | Panel Arbitrase & Mediasi Sengketa Escrow — Admin KawanHuni | `panel_arbitrase_mediasi_sengketa_escrow_admin/` | ✓ | `/super-admin/panel-arbitrase-mediasi-sengketa-escrow-admin` | Pending |
| 3 | Panel Deteksi Fraud & Anomali Transaksi | `panel_deteksi_fraud_anomali_transaksi/`, `panel_deteksi_fraud_anomali_transaksi_mobile/` | —✓ | `/super-admin/panel-deteksi-fraud-anomali-transaksi` | Pending |
| 4 | Pemantau SLA Mitra | `pemantau_sla_mitra_mobile/` | ✓ | `/super-admin/pemantau-sla-mitra` | Pending |
| 5 | Pemantau SLA & Skor Kualitas Layanan Mitra | `pemantau_sla_skor_kualitas_layanan_mitra/` | ✓ | `/super-admin/pemantau-sla-skor-kualitas-layanan-mitra` | Pending |
| 6 | Rekonsiliasi Mutasi & Settlement Keuangan | `rekonsiliasi_mutasi_settlement_keuangan_internal/`, `rekonsiliasi_mutasi_settlement_keuangan_internal_mobile/` | ✓✓ | `/super-admin/rekonsiliasi-mutasi-settlement-keuangan-internal` | Pending |
| 7 | Super Admin: Antrean Tiket & Eskalasi | `super_admin_antrean_tiket_eskalasi/` | ✓ | `/super-admin/super-admin-antrean-tiket-eskalasi` | Pending |
| 8 | Super Admin: Kontrol Fitur & Konfigurasi Aplikasi | `super_admin_kontrol_fitur_konfigurasi_aplikasi/` | ✓ | `/super-admin/super-admin-kontrol-fitur-konfigurasi-aplikasi` | Pending |
| 9 | Super Admin: Kontrol Fitur — Mobile | `super_admin_kontrol_fitur_mobile/` | — | `/super-admin/super-admin-kontrol-fitur` | Pending |
| 10 | Super Admin: Log Audit & Pencairan Dana | `super_admin_log_audit_pencairan_dana/` | ✓ | `/super-admin/super-admin-log-audit-pencairan-dana` | Pending |
| 11 | Super Admin: Log Audit & Pencairan Dana Mobile | `super_admin_log_audit_pencairan_mobile/` | ✓ | `/super-admin/super-admin-log-audit-pencairan` | Pending |
| 12 | Super Admin: Tiket & Eskalasi Mobile | `super_admin_tiket_eskalasi_mobile/` | — | `/super-admin/super-admin-tiket-eskalasi` | Pending |

### Legal, KYC & Documents — 1 screens (0 desktop / 1 mobile) · Roles: all users

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Verifikasi e-KYC | `verifikasi_e_kyc_mobile/` | ✓ | `/app/verifikasi-e-kyc` | Pending |

### Investor & Finance Ecosystem — 1 screens (0 desktop / 1 mobile) · Roles: investor

| # | Screen | Design folders (code.html + screenshot) | Shot | Proposed route | Status |
|---|---|---|---|---|---|
| 1 | Patungan Properti | `patungan_properti_kawanhuni/` | ✓ | `/app/patungan-properti` | Pending |
