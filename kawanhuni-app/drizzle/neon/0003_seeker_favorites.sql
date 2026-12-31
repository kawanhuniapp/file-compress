-- ============================================================================
-- KawanHuni — 0003_seeker_favorites.sql (Neon PostgreSQL)
-- Additive migration: seeker favorites (Phase 4 slice).
-- supabase_user_id is a LOGICAL cross-store reference to Supabase auth.users
-- (the tri-storage architecture does not create physical FKs across stores).
-- Idempotent; non-destructive (no drops, no column changes).
-- ============================================================================
CREATE TABLE IF NOT EXISTS seeker_favorites (
  supabase_user_id  UUID NOT NULL,
  property_id       UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (supabase_user_id, property_id)
);

CREATE INDEX IF NOT EXISTS idx_seeker_favorites_user
  ON seeker_favorites (supabase_user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_seeker_favorites_property
  ON seeker_favorites (property_id);
