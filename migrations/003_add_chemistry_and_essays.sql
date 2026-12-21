-- Migration: 003_add_chemistry_and_essays.sql
-- Safe, idempotent, additive migration for THÁI PHIÊN QUIZ HUB (Môn Hóa học 12).
-- Does NOT delete, truncate, or modify any existing rows in any table.

-- 1. Extend questions table with nullable JSON columns for short-answer configs and SVG/image media
ALTER TABLE questions ADD COLUMN IF NOT EXISTS short_answer_config_json TEXT;
ALTER TABLE questions ADD COLUMN IF NOT EXISTS media_json TEXT;

-- 2. Safely widen CHECK constraints on feedback, notifications, and player_subject_activity to include 'hoa-hoc-12'
ALTER TABLE student_feedback DROP CONSTRAINT IF EXISTS student_feedback_subject_check;
ALTER TABLE student_feedback
  ADD CONSTRAINT student_feedback_subject_check
  CHECK (subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'both', 'none'));

ALTER TABLE notifications DROP CONSTRAINT IF EXISTS notifications_target_check;
ALTER TABLE notifications
  ADD CONSTRAINT notifications_target_check
  CHECK (target IN ('all', 'lich-su-12', 'dia-ly-12', 'hoa-hoc-12'));

ALTER TABLE player_subject_activity DROP CONSTRAINT IF EXISTS player_subject_activity_subject_check;
ALTER TABLE player_subject_activity
  ADD CONSTRAINT player_subject_activity_subject_check
  CHECK (subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12'));

-- 3. Step-by-step essays table (Hóa học 12 Tự luận theo từng bước)
CREATE TABLE IF NOT EXISTS chemistry_essays (
  id TEXT PRIMARY KEY,
  subject TEXT NOT NULL DEFAULT 'hoa-hoc-12',
  lesson TEXT NOT NULL,
  exam_ref TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  problem_md TEXT NOT NULL,
  media_json TEXT,
  steps_json TEXT NOT NULL,
  full_solution_md TEXT NOT NULL,
  difficulty TEXT NOT NULL DEFAULT 'thong_hieu',
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  is_deleted INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chemistry_essays_active_order
  ON chemistry_essays (subject, is_deleted, status, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_chemistry_essays_lesson
  ON chemistry_essays (subject, lesson, is_deleted, status);

-- 4. Per-student step-by-step essay progress
CREATE TABLE IF NOT EXISTS player_essay_progress (
  player_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  essay_id TEXT NOT NULL REFERENCES chemistry_essays(id) ON DELETE CASCADE,
  step_answers_json TEXT NOT NULL DEFAULT '{}',
  step_results_json TEXT NOT NULL DEFAULT '{}',
  completed_steps INTEGER NOT NULL DEFAULT 0,
  total_steps INTEGER NOT NULL DEFAULT 0,
  is_completed INTEGER NOT NULL DEFAULT 0,
  revealed_solution INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (player_id, essay_id)
);

CREATE INDEX IF NOT EXISTS idx_player_essay_progress_player
  ON player_essay_progress (player_id, is_completed);
CREATE INDEX IF NOT EXISTS idx_player_essay_progress_essay
  ON player_essay_progress (essay_id);
