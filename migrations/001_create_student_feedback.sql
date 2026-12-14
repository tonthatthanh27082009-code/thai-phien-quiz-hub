-- Migration: 001_create_student_feedback.sql
-- Safe, idempotent, additive migration for THÁI PHIÊN QUIZ HUB ("Đóng góp ý kiến").
-- Does NOT alter or delete any existing tables or data.

CREATE TABLE IF NOT EXISTS student_feedback (
  id TEXT PRIMARY KEY,
  player_id TEXT NOT NULL REFERENCES players(player_id),
  sender_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (
    category IN (
      'add_question',
      'add_theory',
      'report_error',
      'share_material',
      'ui_feature',
      'other'
    )
  ),
  subject TEXT NOT NULL CHECK (
    subject IN ('lich-su-12', 'dia-ly-12', 'both', 'none')
  ),
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 5 AND 150),
  content TEXT NOT NULL CHECK (char_length(content) BETWEEN 10 AND 3000),
  drive_url TEXT CHECK (drive_url IS NULL OR char_length(drive_url) <= 500),
  status TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'reviewing', 'accepted', 'resolved', 'rejected')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Newest-first admin listing
CREATE INDEX IF NOT EXISTS idx_student_feedback_created_at
  ON student_feedback (created_at DESC);

-- Filter by processing status (including fast highlighting/count of 'new')
CREATE INDEX IF NOT EXISTS idx_student_feedback_status_created
  ON student_feedback (status, created_at DESC);

-- Filter by subject and/or category
CREATE INDEX IF NOT EXISTS idx_student_feedback_subject_category
  ON student_feedback (subject, category, created_at DESC);

-- Foreign-key index on player_id + fast per-player anti-spam window checks
CREATE INDEX IF NOT EXISTS idx_student_feedback_player_created
  ON student_feedback (player_id, created_at DESC);
