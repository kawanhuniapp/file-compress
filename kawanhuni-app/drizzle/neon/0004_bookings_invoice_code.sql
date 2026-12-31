-- ============================================================================
-- KawanHuni — 0004_bookings_invoice_code.sql (Neon PostgreSQL)
-- Additive migration: booking receipt code (architecture doc §4 decision —
-- `invoice_code INV-KH-YYYYMMDD-XXXX` unique) used by the public
-- "Cek Status Booking" lookup (GET /api/v1/bookings/status?code=...).
-- Nullable + no default: existing/legacy rows stay valid; the Phase 5 booking
-- creation flow stamps the code at insert time.
-- Idempotent; non-destructive.
-- ============================================================================
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS invoice_code TEXT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS uq_bookings_invoice_code
  ON bookings (invoice_code) WHERE invoice_code IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_bookings_invoice_code
  ON bookings (invoice_code) WHERE invoice_code IS NOT NULL;
