-- ============================================================================
-- KawanHuni — 0001_init_baseline.sql (Neon PostgreSQL)
-- Verbatim baseline from migrasi_sql_awal_neon_foto_upload.md
-- (001_init_neon_listings.sql). The live Neon database was initialized with
-- exactly this script before 0002_seed_demo_listings.sql was applied.
-- Do not edit; later migrations are additive (0002+).
-- ============================================================================
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Tabel Utama Listing Properti
CREATE TABLE IF NOT EXISTS properties (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supabase_partner_id   UUID NOT NULL,          -- Logical FK ke Supabase partners.id
  slug                  TEXT NOT NULL UNIQUE,
  title                 TEXT NOT NULL,
  property_type         TEXT NOT NULL CHECK (
    property_type IN ('kost', 'rumah', 'apartemen', 'ruko', 'tanah', 'villa', 'gudang')
  ),
  listing_purpose       TEXT NOT NULL CHECK (listing_purpose IN ('sewa', 'jual', 'harian')),
  kost_type             TEXT NULL CHECK (kost_type IN ('putra', 'putri', 'campur')),
  province              TEXT NOT NULL,
  city                  TEXT NOT NULL,
  district              TEXT NOT NULL,
  address_detail        TEXT NOT NULL,
  latitude              NUMERIC(9,6) NULL,
  longitude             NUMERIC(9,6) NULL,

  price_idr             BIGINT NOT NULL CHECK (price_idr >= 0),
  price_period          TEXT NOT NULL DEFAULT 'bulan' CHECK (
    price_period IN ('hari', 'minggu', 'bulan', 'tahun', 'sekali_beli')
  ),
  deposit_idr           BIGINT NOT NULL DEFAULT 0,
  land_area_m2          NUMERIC(8,2) NULL,
  building_area_m2      NUMERIC(8,2) NULL,
  bedrooms              INTEGER NOT NULL DEFAULT 1,
  bathrooms             INTEGER NOT NULL DEFAULT 1,
  is_furnished          BOOLEAN NOT NULL DEFAULT FALSE,
  facilities_json       JSONB NOT NULL DEFAULT '[]'::jsonb,
  description           TEXT NULL,

  -- Status & Visibilitas In-App
  listing_status        TEXT NOT NULL DEFAULT 'draft' CHECK (
    listing_status IN ('draft', 'pending_review', 'active', 'full', 'archived')
  ),
  quality_score         INTEGER NOT NULL DEFAULT 0 CHECK (quality_score BETWEEN 0 AND 100),
  is_instant_survey     BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured_in_app    BOOLEAN NOT NULL DEFAULT FALSE,

  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at            TIMESTAMPTZ NULL
);

-- 2. Tabel Tipe Kamar / Unit (Khusus Kost, Apartemen, Cluster)
CREATE TABLE IF NOT EXISTS property_rooms (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id           UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  room_name             TEXT NOT NULL,
  room_size_label       TEXT NULL,              -- Contoh: '3x4 m'
  monthly_price_idr     BIGINT NOT NULL CHECK (monthly_price_idr >= 0),
  total_units           INTEGER NOT NULL DEFAULT 1 CHECK (total_units >= 0),
  available_units       INTEGER NOT NULL DEFAULT 1 CHECK (available_units >= 0),
  amenities_json        JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active             BOOLEAN NOT NULL DEFAULT TRUE,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tabel Referensi Media Foto & Video di Cloudflare R2
CREATE TABLE IF NOT EXISTS media_assets_r2 (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supabase_uploader_id  UUID NOT NULL,          -- Logical FK ke Supabase users.id
  property_id           UUID NULL REFERENCES properties(id) ON DELETE CASCADE,
  room_id               UUID NULL REFERENCES property_rooms(id) ON DELETE SET NULL,

  asset_scope           TEXT NOT NULL CHECK (
    asset_scope IN (
      'property_cover',
      'property_gallery',
      'room_gallery',
      'virtual_tour_video',
      'denah_2d',
      'user_avatar',
      'user_ktp_kyc',
      'survey_evidence',
      'chat_attachment'
    )
  ),
  r2_bucket             TEXT NOT NULL,          -- Contoh: 'kawanhuni-media' atau 'kawanhuni-kyc-private'
  r2_object_key         TEXT NOT NULL UNIQUE,   -- Contoh: 'listings/{property_id}/cover-01.webp'
  cdn_url               TEXT NULL,              -- URL publik CDN R2 (NULL untuk file privat seperti KTP)
  mime_type             TEXT NOT NULL CHECK (
    mime_type IN (
      'image/jpeg', 'image/png', 'image/webp', 'image/avif',
      'video/mp4', 'video/webm', 'video/quicktime'
    )
  ),
  file_size_bytes       BIGINT NOT NULL CHECK (file_size_bytes > 0),
  width_px              INTEGER NULL,
  height_px             INTEGER NULL,
  duration_sec          INTEGER NULL,           -- Khusus file video
  sort_order            INTEGER NOT NULL DEFAULT 0,
  is_primary            BOOLEAN NOT NULL DEFAULT FALSE,
  is_private            BOOLEAN NOT NULL DEFAULT FALSE, -- TRUE untuk KTP / dokumen KYC
  moderation_status     TEXT NOT NULL DEFAULT 'approved' CHECK (
    moderation_status IN ('pending', 'approved', 'rejected')
  ),
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Tabel Slot Survei Instan Hari Ini & Booking
CREATE TABLE IF NOT EXISTS instant_survey_slots (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id           UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  supabase_partner_id   UUID NOT NULL,
  available_date        DATE NOT NULL,
  slot_window           TEXT NOT NULL,          -- Contoh: '14:00 - 16:00 WITA'
  is_booked             BOOLEAN NOT NULL DEFAULT FALSE,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id           UUID NOT NULL REFERENCES properties(id) ON DELETE RESTRICT,
  room_id               UUID NULL REFERENCES property_rooms(id) ON DELETE SET NULL,
  supabase_seeker_id    UUID NOT NULL,          -- Logical FK ke Supabase users.id
  supabase_partner_id   UUID NOT NULL,          -- Logical FK ke Supabase partners.id
  booking_type          TEXT NOT NULL CHECK (booking_type IN ('survey', 'instant_survey', 'rent', 'buy_dp')),
  total_amount_idr      BIGINT NOT NULL DEFAULT 0,
  status                TEXT NOT NULL DEFAULT 'pending_payment' CHECK (
    status IN ('pending_payment', 'confirmed', 'completed', 'cancelled', 'expired')
  ),
  expires_at            TIMESTAMPTZ NULL,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Tabel Kurasi Koleksi Tematik Mingguan & Skor Kualitas
CREATE TABLE IF NOT EXISTS thematic_collections (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                  TEXT NOT NULL UNIQUE,
  title                 TEXT NOT NULL,
  subtitle              TEXT NULL,
  week_label            TEXT NOT NULL,
  is_active             BOOLEAN NOT NULL DEFAULT TRUE,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS thematic_collection_items (
  collection_id         UUID NOT NULL REFERENCES thematic_collections(id) ON DELETE CASCADE,
  property_id           UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  sort_order            INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (collection_id, property_id)
);

-- ============================================================================
-- Indeks & Constraint Kinerja
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_properties_partner
  ON properties (supabase_partner_id) WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_properties_search
  ON properties (city, property_type, listing_purpose, listing_status, price_idr)
  WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_property_rooms_prop
  ON property_rooms (property_id) WHERE is_active = TRUE;

CREATE UNIQUE INDEX IF NOT EXISTS uq_media_primary_cover_per_property
  ON media_assets_r2 (property_id)
  WHERE is_primary = TRUE AND asset_scope = 'property_cover';

CREATE INDEX IF NOT EXISTS idx_media_assets_property
  ON media_assets_r2 (property_id, sort_order);

CREATE INDEX IF NOT EXISTS idx_media_assets_uploader_scope
  ON media_assets_r2 (supabase_uploader_id, asset_scope);

CREATE INDEX IF NOT EXISTS idx_bookings_seeker_status
  ON bookings (supabase_seeker_id, status, created_at DESC);

-- ============================================================================
-- Trigger Otomatis updated_at
-- ============================================================================

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_properties_updated_at ON properties;
CREATE TRIGGER trg_properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_property_rooms_updated_at ON property_rooms;
CREATE TRIGGER trg_property_rooms_updated_at
  BEFORE UPDATE ON property_rooms
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_bookings_updated_at ON bookings;
CREATE TRIGGER trg_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
