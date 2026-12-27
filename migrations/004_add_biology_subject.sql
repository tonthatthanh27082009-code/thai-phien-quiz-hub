-- Migration: 004_add_biology_subject.sql
-- Safe, idempotent, additive migration for THÁI PHIÊN QUIZ HUB (Môn Sinh học 12).
-- Does NOT delete, truncate, or modify any existing rows in any table.

-- Safely widen CHECK constraints on student_feedback, notifications, and player_subject_activity
-- to include 'sinh-hoc-12' alongside existing subjects.
DO $$
DECLARE r RECORD;
BEGIN
  FOR r IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'student_feedback'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%subject%'
      AND pg_get_constraintdef(oid) NOT LIKE '%sinh-hoc-12%'
  LOOP
    EXECUTE format('ALTER TABLE student_feedback DROP CONSTRAINT %I', r.conname);
  END LOOP;
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'student_feedback'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%sinh-hoc-12%'
  ) THEN
    ALTER TABLE student_feedback
      ADD CONSTRAINT student_feedback_subject_check
      CHECK (subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12', 'both', 'none'));
  END IF;

  FOR r IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'notifications'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%target%'
      AND pg_get_constraintdef(oid) NOT LIKE '%sinh-hoc-12%'
  LOOP
    EXECUTE format('ALTER TABLE notifications DROP CONSTRAINT %I', r.conname);
  END LOOP;
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'notifications'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%sinh-hoc-12%'
  ) THEN
    ALTER TABLE notifications
      ADD CONSTRAINT notifications_target_check
      CHECK (target IN ('all', 'lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12'));
  END IF;

  FOR r IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'player_subject_activity'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%subject%'
      AND pg_get_constraintdef(oid) NOT LIKE '%sinh-hoc-12%'
  LOOP
    EXECUTE format('ALTER TABLE player_subject_activity DROP CONSTRAINT %I', r.conname);
  END LOOP;
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'player_subject_activity'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%sinh-hoc-12%'
  ) THEN
    ALTER TABLE player_subject_activity
      ADD CONSTRAINT player_subject_activity_subject_check
      CHECK (subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12'));
  END IF;
END $$;
