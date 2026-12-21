-- Migration: 002_create_notifications.sql
-- Safe, idempotent, additive migration for THÁI PHIÊN QUIZ HUB ("Hệ thống thông báo").
-- Strictly additive: does NOT alter, update, or delete any existing tables or data.

CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 3 AND 160),
  content TEXT NOT NULL CHECK (char_length(content) BETWEEN 5 AND 5000),
  priority TEXT NOT NULL DEFAULT 'normal' CHECK (
    priority IN ('normal', 'important', 'urgent')
  ),
  target TEXT NOT NULL DEFAULT 'all' CHECK (
    target IN ('all', 'lich-su-12', 'dia-ly-12')
  ),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (
    status IN ('draft', 'published')
  ),
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  published_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS notification_reads (
  id TEXT PRIMARY KEY,
  notification_id TEXT NOT NULL REFERENCES notifications(id) ON DELETE CASCADE,
  player_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  read_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_notification_reads_notif_player UNIQUE (notification_id, player_id)
);

CREATE TABLE IF NOT EXISTS player_subject_activity (
  player_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  subject TEXT NOT NULL CHECK (subject IN ('lich-su-12', 'dia-ly-12')),
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (player_id, subject)
);

-- Student feed: published notifications with pinned first, then newest published
CREATE INDEX IF NOT EXISTS idx_notifications_published_feed
  ON notifications (status, is_pinned DESC, published_at DESC, created_at DESC);

-- Target + status lookup
CREATE INDEX IF NOT EXISTS idx_notifications_target_status
  ON notifications (target, status, published_at DESC);

-- Admin filter by priority/status
CREATE INDEX IF NOT EXISTS idx_notifications_priority_status
  ON notifications (priority, status, created_at DESC);

-- Per-student read lookup & FK index on player_id
CREATE INDEX IF NOT EXISTS idx_notification_reads_player
  ON notification_reads (player_id, notification_id);

-- Per-notification read count & FK index on notification_id (also speeds up ON DELETE CASCADE)
CREATE INDEX IF NOT EXISTS idx_notification_reads_notification
  ON notification_reads (notification_id);

-- Subject lookup for player_subject_activity
CREATE INDEX IF NOT EXISTS idx_player_subject_activity_subject
  ON player_subject_activity (subject, player_id);
