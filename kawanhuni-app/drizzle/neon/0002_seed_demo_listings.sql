-- ============================================================================
-- KawanHuni — 0002_seed_demo_listings.sql
-- Seed data for the canonical demo listings taken 1:1 from the Google Stitch
-- design references (kawanhuni_platform_ekosistem_properti_sulawesi/code.html and
-- detail_properti_kost_putri_harmoni_palu_selatan_kawanhuni/code.html embedded
-- PROPERTIES object, plus the search designs' cards).
--
-- Partners are logical references (supabase_partner_id) — see
-- kawanhuni-app/content/partners.json until the Supabase partner registry is
-- wired (Phase 3). Media cdn_url values are stable OSS-hosted photos.
--
-- Idempotent: ON CONFLICT (slug) / natural keys DO NOTHING.
-- Run on Neon PostgreSQL (see ENVIRONMENT_SETUP.md).
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Additive table: per-room dimension records (architecture doc §D property_rooms
-- dimension model; named property_room_dimensions to avoid clashing with the
-- baseline migration's property_rooms = unit-type table).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS property_room_dimensions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id     UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  room_type       TEXT NOT NULL,            -- e.g. 'kamar_tidur', 'kamar_mandi', 'dapur'
  room_label      TEXT NOT NULL,            -- e.g. 'Kamar Tidur Standar'
  length_m        NUMERIC(5,2) NOT NULL,
  width_m          NUMERIC(5,2) NOT NULL,
  dimension_label TEXT NOT NULL,            -- e.g. '3 x 4 m (12 m²)'
  floor_level     INTEGER NULL,
  notes           TEXT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_room_dims_property ON property_room_dimensions (property_id);

-- ---------------------------------------------------------------------------
-- Canonical partner UUIDs (logical references to future Supabase partners rows)
-- ---------------------------------------------------------------------------
-- 11111111-1111-4111-8111-111111111101  Ibu Rahmawati (Pemilik Individu, Palu)
-- 11111111-1111-4111-8111-111111111102  PT Celebes Karya Hunian (Developer, Makassar)
-- 11111111-1111-4111-8111-111111111103  Agen Properti Sulut (Kantor Agensi, Manado)
-- 11111111-1111-4111-8111-111111111104  Pengelola Vila Teluk Kendari (Kendari)
-- 11111111-1111-4111-8111-111111111105  Ibu Nurhayati (Pemilik Kost, Gorontalo)
-- 11111111-1111-4111-8111-111111111106  Bapak Hasanuddin (Pemilik Kost, Mamuju)
-- 11111111-1111-4111-8111-111111111107  Griya Asri Property (Agensi, Makassar)

-- ---------------------------------------------------------------------------
-- Properties (8 listings, 6 Sulawesi provinces)
-- ---------------------------------------------------------------------------
INSERT INTO properties (
  id, supabase_partner_id, slug, title, property_type, listing_purpose, kost_type,
  province, city, district, address_detail, latitude, longitude,
  price_idr, price_period, deposit_idr, land_area_m2, building_area_m2,
  bedrooms, bathrooms, is_furnished, facilities_json, description,
  listing_status, quality_score, is_instant_survey, is_featured_in_app
) VALUES
  -- 1. Kost Putri Harmoni Palu Selatan (canonical Stitch detail page)
  ('aaaa0001-0000-4000-8000-000000000001', '11111111-1111-4111-8111-111111111101',
   'kost-putri-harmoni-palu-selatan', 'Kost Putri Harmoni Palu Selatan', 'kost', 'sewa', 'putri',
   'Sulawesi Tengah', 'Kota Palu', 'Palu Selatan',
   'Jl. Dewi Sartika No. 42, Kel. Birobuli Utara, Kec. Palu Selatan, Kota Palu', -0.9244, 119.8609,
   1250000, 'bulan', 625000, 320, 240, 1, 1, FALSE,
   '["CCTV 24 Jam","Dapur Bersama","Parkir Motor Beratap","Akses Gerbang Khusus Penghuni","Wi-Fi"]'::jsonb,
   'Bangunan kost dua lantai yang tenang dan aman, berjarak 5 menit dari area perkantoran dan kampus di Palu Selatan. Dilengkapi dapur bersama, area parkir motor beratap, CCTV 24 jam, dan akses gerbang khusus penghuni.',
   'active', 88, TRUE, TRUE),
  -- 2. Kost Eksklusif Tadulako Residence (from search design)
  ('aaaa0001-0000-4000-8000-000000000002', '11111111-1111-4111-8111-111111111101',
   'kost-eksklusif-tadulako-palu', 'Kost Eksklusif Tadulako Residence', 'kost', 'sewa', 'campur',
   'Sulawesi Tengah', 'Kota Palu', 'Mantikulore',
   'Jl. Mohammad Yamin, Kec. Mantikulore, Kota Palu', -0.8894, 119.8938,
   1350000, 'bulan', 675000, 400, 300, 1, 1, TRUE,
   '["AC","Wi-Fi","Kamar Mandi Dalam","Keamanan 24 Jam","Laundry Area"]'::jsonb,
   'Kost eksklusif dekat Universitas Tadulako dengan kamar ber-AC, keamanan 24 jam, dan area laundry bersama. Cocok untuk mahasiswa dan profesional muda.',
   'active', 84, TRUE, TRUE),
  -- 3. Cluster Taman Losari Residence (canonical Stitch)
  ('aaaa0001-0000-4000-8000-000000000003', '11111111-1111-4111-8111-111111111102',
   'cluster-taman-losari-residence', 'Cluster Taman Losari Residence', 'rumah', 'jual', NULL,
   'Sulawesi Selatan', 'Kota Makassar', 'Panakkukang',
   'Kawasan Panakkukang, Kota Makassar', -5.1477, 119.4327,
   685000000, 'sekali_beli', 0, 98, 45, 2, 1, FALSE,
   '["One-Gate System 24 Jam","SHM Pecah Per Unit","Taman Cluster","Carport","Playground Anak"]'::jsonb,
   'Hunian klaster modern di kawasan strategis Panakkukang Makassar dengan keamanan one-gate system 24 jam, legalitas SHM pecah per unit, dan dukungan KPR bank rekanan.',
   'active', 90, FALSE, TRUE),
  -- 4. Cluster Griya Panakkukang Asri (from mobile search design)
  ('aaaa0001-0000-4000-8000-000000000004', '11111111-1111-4111-8111-111111111107',
   'cluster-griya-panakkukang-asri', 'Cluster Griya Panakkukang Asri Tipe 54', 'rumah', 'jual', NULL,
   'Sulawesi Selatan', 'Kota Makassar', 'Panakkukang',
   'Jl. Bougenville, Panakkukang, Makassar', -5.1522, 119.4383,
   785000000, 'sekali_beli', 0, 120, 54, 3, 2, FALSE,
   '["Bisa KPR","One-Gate System","Carport","Taman Depan","SHM"]'::jsonb,
   'Rumah tipe 54 siap huni di cluster asri Panakkukang dengan taman depan, carport, dan legalitas SHM. Bisa KPR melalui bank rekanan.',
   'active', 82, FALSE, FALSE),
  -- 5. Ruko 3 Lantai Boulevard (canonical Stitch)
  ('aaaa0001-0000-4000-8000-000000000005', '11111111-1111-4111-8111-111111111103',
   'ruko-3-lantai-boulevard-manado', 'Ruko 3 Lantai Boulevard', 'ruko', 'sewa', NULL,
   'Sulawesi Utara', 'Kota Manado', 'Sario',
   'Koridor Boulevard, Kec. Sario, Kota Manado', 1.4818, 124.8405,
   95000000, 'tahun', 95000000, 45, 180, 0, 3, FALSE,
   '["Listrik 4400 VA","Parkir Depan 5x5 m","3 Lantai Siap Pakai","Lokasi Koridor Bisnis"]'::jsonb,
   'Ruko 3 lantai di koridor bisnis Boulevard Manado, sangat strategis untuk kantor cabang, klinik, showroom, maupun usaha ritel modern.',
   'active', 86, FALSE, TRUE),
  -- 6. Vila & Homestay Teluk Kendari (canonical Stitch)
  ('aaaa0001-0000-4000-8000-000000000006', '11111111-1111-4111-8111-111111111104',
   'vila-homestay-teluk-kendari', 'Vila & Homestay Teluk Kendari', 'villa', 'harian', NULL,
   'Sulawesi Tenggara', 'Kota Kendari', 'Mandonga',
   'Kec. Mandonga, Kota Kendari', -3.9770, 122.5221,
   450000, 'hari', 0, 500, 280, 3, 2, TRUE,
   '["Kolam Renang","Sarapan","Panorama Teluk","Wi-Fi","Area Bersantai Keluarga"]'::jsonb,
   'Akomodasi nyaman dengan panorama langsung Teluk Kendari, dilengkapi kolam renang, area bersantai keluarga, dan akses mudah ke pusat kota Mandonga.',
   'active', 87, FALSE, TRUE),
  -- 7. Rumah Keluarga Hulonthalangi (from search design)
  ('aaaa0001-0000-4000-8000-000000000007', '11111111-1111-4111-8111-111111111105',
   'rumah-keluarga-hulonthalangi-gorontalo', 'Rumah Keluarga Hulonthalangi Asri', 'rumah', 'sewa', NULL,
   'Gorontalo', 'Kota Gorontalo', 'Kota Selatan',
   'Kec. Kota Selatan, Kota Gorontalo', 0.5435, 123.0611,
   28000000, 'tahun', 28000000, 120, 70, 3, 1, FALSE,
   '["Halaman Luas","Dapur","Carport","Lingkungan Keluarga"]'::jsonb,
   'Rumah keluarga satu lantai yang asri di Kota Selatan Gorontalo dengan halaman luas untuk anak bermain dan lingkungan tetangga yang ramah.',
   'active', 78, FALSE, FALSE),
  -- 8. Kost Putra Baru Mamuju (completes 6 provinces, follows design patterns)
  ('aaaa0001-0000-4000-8000-000000000008', '11111111-1111-4111-8111-111111111106',
   'kost-putra-maju-mamuju', 'Kost Putra Maju Mamuju', 'kost', 'sewa', 'putra',
   'Sulawesi Barat', 'Kota Mamuju', 'Mamuju Tengah',
   'Jl. Abdul Rachman Saleh, Kec. Mamuju, Kota Mamuju', -2.6765, 118.8881,
   850000, 'bulan', 425000, 250, 180, 1, 1, FALSE,
   '["Wi-Fi","Dapur Bersama","Parkir Motor","Kamar Mandi Dalam"]'::jsonb,
   'Kost putra bersih dan terjangkau di pusat Kota Mamuju, dekat perkantoran dan pasar, dengan kamar mandi dalam di setiap kamar.',
   'active', 76, FALSE, FALSE)
ON CONFLICT (slug) DO NOTHING;

-- ---------------------------------------------------------------------------
-- Unit types (property_rooms — baseline migration semantics)
-- ---------------------------------------------------------------------------
INSERT INTO property_rooms (id, property_id, room_name, room_size_label, monthly_price_idr, total_units, available_units, amenities_json, is_active)
SELECT t.id::uuid, t.property_id::uuid, t.room_name, t.room_size_label, t.monthly_price_idr::bigint, t.total_units::int, t.available_units::int, t.amenities_json, t.is_active FROM (VALUES
  ('bbbb0002-0000-4000-8000-000000000001', 'aaaa0001-0000-4000-8000-000000000001', 'Tipe Standar Kipas', 'Kamar 3x4 m • KM Dalam 1.5x2 m', 1250000, 3, 3, '["Kasur","Lemari","Meja Belajar","Kipas"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000002', 'aaaa0001-0000-4000-8000-000000000001', 'Tipe Eksklusif AC',  'Kamar 4x4 m • KM Dalam 2x2 m • Balkon 1.5x3 m', 1850000, 1, 1, '["AC","Wi-Fi","Kasur","Lemari","Balkon"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000003', 'aaaa0001-0000-4000-8000-000000000002', 'Kamar Eksklusif AC', 'Kamar 3.5x4 m • KM Dalam 2x2 m', 1350000, 3, 3, '["AC","Wi-Fi","Kasur","Lemari"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000004', 'aaaa0001-0000-4000-8000-000000000003', 'Tipe 45 / 84', '2 KT (4x4 & 3x3) • 1 KM (2x2) • R. Tamu 4x5 • Carport 3x5', 685000000, 4, 4, '["Siap Huni","SHM"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000005', 'aaaa0001-0000-4000-8000-000000000003', 'Tipe 60 / 98', '3 KT (4x4, 3x3.5, 3x3) • 2 KM (2x2) • Taman Belakang 3x4', 860000000, 2, 2, '["Siap Huni","SHM","Taman"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000006', 'aaaa0001-0000-4000-8000-000000000004', 'Tipe 54 Panakkukang', '3 KT (4x4, 3x3.5, 3x3) • 2 KM (2x2) • Carport', 785000000, 2, 2, '["Bisa KPR","Siap Huni","SHM"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000007', 'aaaa0001-0000-4000-8000-000000000005', 'Unit Ruko Boulevard Utama', 'Area Usaha 5x12 m • KM tiap lantai • Parkir 5x5 m', 95000000, 1, 1, '["4400 VA","Siap Pakai"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000008', 'aaaa0001-0000-4000-8000-000000000006', 'Kamar Deluxe Teluk',   'Kamar 4x5 m • KM Dalam 2x2.5 m • Balkon 2x4 m', 450000, 3, 3, '["Sarapan","AC","Wi-Fi"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000009', 'aaaa0001-0000-4000-8000-000000000006', 'Vila Keluarga 3 Kamar', '3 KT (4x4) • 2 KM (2x2.5) • R. Keluarga 5x6 • Kolam', 1250000, 1, 1, '["Kolam Renang","Sarapan","Dapur"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000010','aaaa0001-0000-4000-8000-000000000007', 'Rumah Hulonthalangi', '3 KT • 1 KM • R. Tamu 4x4 • Dapur 3x3', 28000000, 1, 1, '["Halaman","Carport"]'::jsonb, TRUE),
  ('bbbb0002-0000-4000-8000-000000000011','aaaa0001-0000-4000-8000-000000000008', 'Kamar Standar KM Dalam', 'Kamar 3x3.5 m • KM Dalam 1.5x2 m', 850000, 6, 6, '["Kasur","Lemari","Wi-Fi"]'::jsonb, TRUE)
) AS t(id, property_id, room_name, room_size_label, monthly_price_idr, total_units, available_units, amenities_json, is_active)
WHERE NOT EXISTS (SELECT 1 FROM property_rooms pr WHERE pr.id = t.id::uuid);

-- ---------------------------------------------------------------------------
-- Room dimension records (design "Ukuran Ruangan" tables — every room incl.
-- kamar mandi, per handoff §3.1)
-- ---------------------------------------------------------------------------
INSERT INTO property_room_dimensions (property_id, room_type, room_label, length_m, width_m, dimension_label)
SELECT t.property_id::uuid, t.room_type, t.room_label, t.length_m::numeric, t.width_m::numeric, t.dimension_label FROM (VALUES
  -- Kost Putri Harmoni
  ('aaaa0001-0000-4000-8000-000000000001', 'kamar_tidur',   'Kamar Tidur Standar',    3.0, 4.0, '3 x 4 m (12 m²)'),
  ('aaaa0001-0000-4000-8000-000000000001', 'kamar_tidur',   'Kamar Tidur Eksklusif', 4.0, 4.0, '4 x 4 m (16 m²)'),
  ('aaaa0001-0000-4000-8000-000000000001', 'kamar_mandi',   'Kamar Mandi Dalam',     1.5, 2.0, '1.5 x 2 m (3 m²)'),
  ('aaaa0001-0000-4000-8000-000000000001', 'dapur',         'Dapur Bersama',          3.0, 4.0, '3 x 4 m (12 m²)'),
  ('aaaa0001-0000-4000-8000-000000000001', 'ruang_santai',  'Ruang Santai / Komunal',4.0, 5.0, '4 x 5 m (20 m²)'),
  ('aaaa0001-0000-4000-8000-000000000001', 'carport_parkir','Parkir Motor Beratap',  3.0, 6.0, '3 x 6 m (18 m²)'),
  -- Kost Tadulako
  ('aaaa0001-0000-4000-8000-000000000002', 'kamar_tidur',   'Kamar Eksklusif AC',    3.5, 4.0, '3.5 x 4 m (14 m²)'),
  ('aaaa0001-0000-4000-8000-000000000002', 'kamar_mandi',   'Kamar Mandi Dalam',     2.0, 2.0, '2 x 2 m (4 m²)'),
  ('aaaa0001-0000-4000-8000-000000000002', 'dapur',         'Dapur Bersama',          3.0, 3.0, '3 x 3 m (9 m²)'),
  -- Cluster Taman Losari
  ('aaaa0001-0000-4000-8000-000000000003', 'kamar_tidur',   'Kamar Tidur Utama',     4.0, 4.0, '4 x 4 m (16 m²)'),
  ('aaaa0001-0000-4000-8000-000000000003', 'kamar_tidur',   'Kamar Tidur Anak',      3.0, 3.0, '3 x 3 m (9 m²)'),
  ('aaaa0001-0000-4000-8000-000000000003', 'kamar_mandi',   'Kamar Mandi',           2.0, 2.0, '2 x 2 m (4 m²)'),
  ('aaaa0001-0000-4000-8000-000000000003', 'ruang_tamu',    'Ruang Tamu & Keluarga', 4.0, 5.0, '4 x 5 m (20 m²)'),
  ('aaaa0001-0000-4000-8000-000000000003', 'dapur',         'Dapur & Ruang Makan',   3.0, 3.5, '3 x 3.5 m (10.5 m²)'),
  ('aaaa0001-0000-4000-8000-000000000003', 'carport_parkir','Carport & Teras',       3.0, 5.0, '3 x 5 m (15 m²)'),
  -- Griya Panakkukang
  ('aaaa0001-0000-4000-8000-000000000004', 'kamar_tidur',   'Kamar Tidur Utama',     4.0, 4.0, '4 x 4 m (16 m²)'),
  ('aaaa0001-0000-4000-8000-000000000004', 'kamar_tidur',   'Kamar Tidur Anak 1',   3.0, 3.5, '3 x 3.5 m (10.5 m²)'),
  ('aaaa0001-0000-4000-8000-000000000004', 'kamar_tidur',   'Kamar Tidur Anak 2',   3.0, 3.0, '3 x 3 m (9 m²)'),
  ('aaaa0001-0000-4000-8000-000000000004', 'kamar_mandi',   'Kamar Mandi',           2.0, 2.0, '2 x 2 m (4 m²)'),
  ('aaaa0001-0000-4000-8000-000000000004', 'carport_parkir','Carport',                3.0, 5.0, '3 x 5 m (15 m²)'),
  -- Ruko Boulevard
  ('aaaa0001-0000-4000-8000-000000000005', 'area_usaha',    'Area Usaha Lt. 1',      5.0, 12.0, '5 x 12 m (60 m²)'),
  ('aaaa0001-0000-4000-8000-000000000005', 'ruang_kantor',  'Ruang Kantor Lt. 2',   5.0, 12.0, '5 x 12 m (60 m²)'),
  ('aaaa0001-0000-4000-8000-000000000005', 'ruang_serbaguna','Ruang Serbaguna Lt. 3',5.0, 12.0, '5 x 12 m (60 m²)'),
  ('aaaa0001-0000-4000-8000-000000000005', 'kamar_mandi',   'Kamar Mandi (3 Unit)', 1.5, 2.0, '1.5 x 2 m (3 m²)'),
  ('aaaa0001-0000-4000-8000-000000000005', 'gudang',        'Pantry / Gudang',       2.5, 3.0, '2.5 x 3 m (7.5 m²)'),
  ('aaaa0001-0000-4000-8000-000000000005', 'carport_parkir','Area Parkir Depan',    5.0, 5.0, '5 x 5 m (25 m²)'),
  -- Vila Teluk Kendari
  ('aaaa0001-0000-4000-8000-000000000006', 'kamar_tidur',   'Kamar Tidur Utama',     4.0, 5.0, '4 x 5 m (20 m²)'),
  ('aaaa0001-0000-4000-8000-000000000006', 'kamar_tidur',   'Kamar Tidur Tamu',     3.5, 4.0, '3.5 x 4 m (14 m²)'),
  ('aaaa0001-0000-4000-8000-000000000006', 'kamar_mandi',   'Kamar Mandi Dalam',    2.0, 2.5, '2 x 2.5 m (5 m²)'),
  ('aaaa0001-0000-4000-8000-000000000006', 'ruang_tamu',    'Ruang Keluarga',       5.0, 6.0, '5 x 6 m (30 m²)'),
  ('aaaa0001-0000-4000-8000-000000000006', 'dapur',         'Dapur & Ruang Makan',  3.5, 4.0, '3.5 x 4 m (14 m²)'),
  ('aaaa0001-0000-4000-8000-000000000006', 'teras',         'Teras & Kolam Renang', 3.0, 6.0, '3 x 6 m (18 m²)'),
  -- Rumah Gorontalo
  ('aaaa0001-0000-4000-8000-000000000007', 'kamar_tidur',   'Kamar Tidur Utama',     3.0, 4.0, '3 x 4 m (12 m²)'),
  ('aaaa0001-0000-4000-8000-000000000007', 'kamar_mandi',   'Kamar Mandi',          1.5, 2.0, '1.5 x 2 m (3 m²)'),
  ('aaaa0001-0000-4000-8000-000000000007', 'ruang_tamu',    'Ruang Tamu',           4.0, 4.0, '4 x 4 m (16 m²)'),
  ('aaaa0001-0000-4000-8000-000000000007', 'dapur',         'Dapur',                 3.0, 3.0, '3 x 3 m (9 m²)'),
  -- Kost Putra Mamuju
  ('aaaa0001-0000-4000-8000-000000000008', 'kamar_tidur',   'Kamar Standar',         3.0, 3.5, '3 x 3.5 m (10.5 m²)'),
  ('aaaa0001-0000-4000-8000-000000000008', 'kamar_mandi',   'Kamar Mandi Dalam',    1.5, 2.0, '1.5 x 2 m (3 m²)'),
  ('aaaa0001-0000-4000-8000-000000000008', 'dapur',         'Dapur Bersama',         3.0, 3.0, '3 x 3 m (9 m²)')
) AS t(property_id, room_type, room_label, length_m, width_m, dimension_label)
WHERE NOT EXISTS (SELECT 1 FROM property_room_dimensions d WHERE d.property_id = t.property_id::uuid AND d.room_label = t.room_label);

-- ---------------------------------------------------------------------------
-- Media assets (stable OSS-hosted reference photos; r2 bucket metadata points
-- at the future Cloudflare R2 public bucket per tri-storage architecture)
-- ---------------------------------------------------------------------------
INSERT INTO media_assets_r2 (id, supabase_uploader_id, property_id, asset_scope, r2_bucket, r2_object_key, cdn_url, mime_type, file_size_bytes, sort_order, is_primary, is_private, moderation_status)
SELECT t.id::uuid, t.supabase_uploader_id::uuid, t.property_id::uuid, t.asset_scope, t.r2_bucket, t.r2_object_key, t.cdn_url, t.mime_type, t.file_size_bytes::bigint, t.sort_order::int, t.is_primary, t.is_private, t.moderation_status FROM (VALUES
  -- Kost Putri Harmoni (kost_putri exterior + interior gallery)
  ('cccc0003-0000-4000-8000-000000000001','11111111-1111-4111-8111-111111111101','aaaa0001-0000-4000-8000-000000000001','property_cover','kawanhuni-media','listings/kost-harmoni/cover.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c961bd2166ac.jpg','image/jpeg',384000,0,TRUE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000002','11111111-1111-4111-8111-111111111101','aaaa0001-0000-4000-8000-000000000001','property_gallery','kawanhuni-media','listings/kost-harmoni/01-kamar.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c36d6be736ae.jpg','image/jpeg',352000,1,FALSE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000003','11111111-1111-4111-8111-111111111101','aaaa0001-0000-4000-8000-000000000001','property_gallery','kawanhuni-media','listings/kost-harmoni/02-kamar.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b0e7f3085dad.jpg','image/jpeg',361000,2,FALSE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000004','11111111-1111-4111-8111-111111111101','aaaa0001-0000-4000-8000-000000000001','property_gallery','kawanhuni-media','listings/kost-harmoni/03-eksterior.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d015e4694eaf.jpeg','image/jpeg',402000,3,FALSE,FALSE,'approved'),
  -- Kost Tadulako
  ('cccc0003-0000-4000-8000-000000000011','11111111-1111-4111-8111-111111111101','aaaa0001-0000-4000-8000-000000000002','property_cover','kawanhuni-media','listings/kost-tadulako/cover.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/5a0a62144bbf.jpeg','image/jpeg',377000,0,TRUE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000012','11111111-1111-4111-8111-111111111101','aaaa0001-0000-4000-8000-000000000002','property_gallery','kawanhuni-media','listings/kost-tadulako/01-kamar.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/deb3d61297f3.jpg','image/jpeg',349000,1,FALSE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000013','11111111-1111-4111-8111-111111111101','aaaa0001-0000-4000-8000-000000000002','property_gallery','kawanhuni-media','listings/kost-tadulako/02-kamar.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/345495e6a371.jpg','image/jpeg',355000,2,FALSE,FALSE,'approved'),
  -- Cluster Taman Losari
  ('cccc0003-0000-4000-8000-000000000021','11111111-1111-4111-8111-111111111102','aaaa0001-0000-4000-8000-000000000003','property_cover','kawanhuni-media','listings/cluster-losari/cover.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/cebbf7ed0dfc.png','image/png',528000,0,TRUE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000022','11111111-1111-4111-8111-111111111102','aaaa0001-0000-4000-8000-000000000003','property_gallery','kawanhuni-media','listings/cluster-losari/01-rumah.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c9dbd9ac79a3.jpg','image/jpeg',398000,1,FALSE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000023','11111111-1111-4111-8111-111111111102','aaaa0001-0000-4000-8000-000000000003','property_gallery','kawanhuni-media','listings/cluster-losari/02-rumah.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b02cf332b4eb.jpg','image/jpeg',411000,2,FALSE,FALSE,'approved'),
  -- Griya Panakkukang
  ('cccc0003-0000-4000-8000-000000000031','11111111-1111-4111-8111-111111111107','aaaa0001-0000-4000-8000-000000000004','property_cover','kawanhuni-media','listings/griya-panakkukang/cover.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1258228bd351.jpg','image/jpeg',382000,0,TRUE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000032','11111111-1111-4111-8111-111111111107','aaaa0001-0000-4000-8000-000000000004','property_gallery','kawanhuni-media','listings/griya-panakkukang/01-rumah.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/2b58d0f668ca.jpg','image/jpeg',367000,1,FALSE,FALSE,'approved'),
  -- Ruko Boulevard
  ('cccc0003-0000-4000-8000-000000000041','11111111-1111-4111-8111-111111111103','aaaa0001-0000-4000-8000-000000000005','property_cover','kawanhuni-media','listings/ruko-boulevard/cover.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/bfbc3c825ad1.jpg','image/jpeg',390000,0,TRUE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000042','11111111-1111-4111-8111-111111111103','aaaa0001-0000-4000-8000-000000000005','property_gallery','kawanhuni-media','listings/ruko-boulevard/01-ruko.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/48e129d29a6a.jpg','image/jpeg',376000,1,FALSE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000043','11111111-1111-4111-8111-111111111103','aaaa0001-0000-4000-8000-000000000005','property_gallery','kawanhuni-media','listings/ruko-boulevard/02-ruko.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/04b7a5781309.jpg','image/jpeg',388000,2,FALSE,FALSE,'approved'),
  -- Vila Teluk Kendari
  ('cccc0003-0000-4000-8000-000000000051','11111111-1111-4111-8111-111111111104','aaaa0001-0000-4000-8000-000000000006','property_cover','kawanhuni-media','listings/vila-kendari/cover.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/cd7fd3e0e290.jpg','image/jpeg',415000,0,TRUE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000052','11111111-1111-4111-8111-111111111104','aaaa0001-0000-4000-8000-000000000006','property_gallery','kawanhuni-media','listings/vila-kendari/01-vila.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1b5b4c51fc63.jpeg','image/jpeg',403000,1,FALSE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000053','11111111-1111-4111-8111-111111111104','aaaa0001-0000-4000-8000-000000000006','property_gallery','kawanhuni-media','listings/vila-kendari/02-vila.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b332dc144da0.jpg','image/jpeg',394000,2,FALSE,FALSE,'approved'),
  -- Rumah Gorontalo
  ('cccc0003-0000-4000-8000-000000000061','11111111-1111-4111-8111-111111111105','aaaa0001-0000-4000-8000-000000000007','property_cover','kawanhuni-media','listings/rumah-gorontalo/cover.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/391fe6f7a95b.jpeg','image/jpeg',371000,0,TRUE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000062','11111111-1111-4111-8111-111111111105','aaaa0001-0000-4000-8000-000000000007','property_gallery','kawanhuni-media','listings/rumah-gorontalo/01-rumah.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/8fdc8760316e.jpg','image/jpeg',364000,1,FALSE,FALSE,'approved'),
  -- Kost Putra Mamuju
  ('cccc0003-0000-4000-8000-000000000071','11111111-1111-4111-8111-111111111106','aaaa0001-0000-4000-8000-000000000008','property_cover','kawanhuni-media','listings/kost-mamuju/cover.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0eb874bf8f92.jpg','image/jpeg',358000,0,TRUE,FALSE,'approved'),
  ('cccc0003-0000-4000-8000-000000000072','11111111-1111-4111-8111-111111111106','aaaa0001-0000-4000-8000-000000000008','property_gallery','kawanhuni-media','listings/kost-mamuju/01-kamar.jpg','https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/5da3ebe75269.jpg','image/jpeg',347000,1,FALSE,FALSE,'approved')
) AS t(id, supabase_uploader_id, property_id, asset_scope, r2_bucket, r2_object_key, cdn_url, mime_type, file_size_bytes, sort_order, is_primary, is_private, moderation_status)
WHERE NOT EXISTS (SELECT 1 FROM media_assets_r2 m WHERE m.id = t.id::uuid);

-- ---------------------------------------------------------------------------
-- Instant survey slots ("Siap Survei Hari Ini") for the instant-survey kosts
-- ---------------------------------------------------------------------------
INSERT INTO instant_survey_slots (id, property_id, supabase_partner_id, available_date, slot_window, is_booked)
SELECT t.id::uuid, t.property_id::uuid, t.supabase_partner_id::uuid, t.available_date, t.slot_window, t.is_booked FROM (VALUES
  ('dddd0004-0000-4000-8000-000000000001','aaaa0001-0000-4000-8000-000000000001','11111111-1111-4111-8111-111111111101', CURRENT_DATE,      '10:00 - 12:00 WITA', FALSE),
  ('dddd0004-0000-4000-8000-000000000002','aaaa0001-0000-4000-8000-000000000001','11111111-1111-4111-8111-111111111101', CURRENT_DATE,      '14:00 - 16:00 WITA', FALSE),
  ('dddd0004-0000-4000-8000-000000000003','aaaa0001-0000-4000-8000-000000000002','11111111-1111-4111-8111-111111111101', CURRENT_DATE + 1,  '10:00 - 12:00 WITA', FALSE)
) AS t(id, property_id, supabase_partner_id, available_date, slot_window, is_booked)
WHERE NOT EXISTS (SELECT 1 FROM instant_survey_slots s WHERE s.id = t.id::uuid);
