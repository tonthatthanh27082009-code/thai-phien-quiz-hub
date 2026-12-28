import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Pool, type PoolClient } from 'pg';
import {
  buildNotificationPreview,
  DEFAULT_SCORING_CONFIG,
  normalizeSubjectId,
  type ActiveAttemptResponse,
  type AdminChemistryEssay,
  type AdminFeedbackListResponse,
  type AdminFeedbackStats,
  type AdminHistoryEssay,
  type AdminKnowledgeLesson,
  type AdminLeaderboardPlayerSummary,
  type AdminNotificationItem,
  type AdminNotificationsListResponse,
  type AdminNotificationStats,
  type AnswerQuestionResponse,
  type AnswersMap,
  type AttemptSummary,
  type ChemistryEssayDetail,
  type ChemistryEssaySummary,
  type ClientHistoryRecallGroup,
  type DifficultyLevel,
  type EssayStatus,
  type EssayStep,
  type EssayStepAnswer,
  type EssayStepCheckResult,
  type FeedbackCategory,
  type FeedbackItem,
  type FeedbackStatus,
  type FeedbackSubject,
  type HistoryEssayMeta,
  type HistoryQuestionNumber,
  type HistoryRecallGradeResponse,
  type HistoryRecallGroup,
  type HistoryRecallGroupGradeResult,
  type HistoryRecallMistakeSummary,
  type HistoryRecallMode,
  type KnowledgeChapter,
  type KnowledgeHubResponse,
  type KnowledgeImportance,
  type KnowledgeLessonDetail,
  type KnowledgeLessonSummary,
  type KnowledgeLessonVersion,
  type KnowledgeStatus,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  type LessonId,
  type LessonQuestionCounts,
  type NotificationPriority,
  type NotificationStatus,
  type NotificationTarget,
  type PlayerSession,
  type Question,
  type QuestionMediaItem,
  type QuestionSource,
  type QuestionType,
  type QuestionTypeFilter,
  type ReviewStatus,
  type ScoringConfig,
  type ShortAnswerConfig,
  type StudentHistoryEssayStudy,
  type StudentNotificationItem,
  type StudentNotificationsResponse,
  type SubjectCounts,
  type SubjectId,
  type SubmittedAttemptResponse,
} from '../shared/types.js';
import { hashSecret } from './auth.js';
import {
  applyGradeResultToProgress,
  buildClientRecallGroups,
  buildMistakeSummary,
  emptyHistoryRecallProgress,
  gradeHistoryRecallGroup,
  parseStoredHistoryRecallProgress,
  type StoredHistoryRecallProgress,
} from './historyRecallScoring.js';
import {
  toClientEssayStep,
  toClientQuestion,
  type BankStats,
  type KnowledgeSeedPayload,
  type QuestionFilter,
} from './db.js';
import { pickRandomUnique } from './random.js';
import {
  computeLiveProgress,
  gradeAttempt,
  isQuestionAnswered,
  sanitizeAndGradeEssayStep,
  sanitizeAnswerForQuestion,
} from './scoring.js';
import type { QuizStoreLike } from './storeInterface.js';

interface QuestionRow {
  id: string;
  subject: string;
  lesson: string;
  question_type: string;
  question_text: string;
  passage: string | null;
  options_json: string | null;
  statements_json: string | null;
  short_answer_config_json: string | null;
  media_json: string | null;
  correct_answer_json: string;
  explanation: string;
  difficulty: string;
  source: string;
  source_ref: string;
  review_status: string;
  review_note: string | null;
  is_deleted: number;
  created_at: string;
  updated_at: string;
}

interface ChemistryEssayRow {
  id: string;
  subject: string;
  lesson: string;
  exam_ref: string;
  title: string;
  problem_md: string;
  media_json: string;
  steps_json: string;
  full_solution_md: string;
  difficulty: string;
  sort_order: number;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}

interface PlayerEssayProgressRow {
  essay_id: string;
  step_answers_json: string;
  step_results_json: string;
  completed_steps: number;
  total_steps: number;
  is_completed: number;
  revealed_solution: number;
}

interface AttemptRow {
  attempt_id: string;
  player_id: string;
  display_name: string;
  subject: string;
  lesson_filter: string | null;
  question_type_filter: string | null;
  knowledge_lesson_id: string | null;
  status: string;
  selected_question_ids_json: string;
  question_snapshots_json: string;
  answers_json: string;
  scoring_config_json: string;
  correct_count: number;
  partial_count: number;
  wrong_count: number;
  answered_count: number;
  total_questions: number;
  tf_statements_correct: number;
  tf_statements_total: number;
  accuracy_points: number;
  max_accuracy_points: number;
  speed_bonus: number;
  accuracy_percent: number;
  score: number;
  completion_time: number;
  started_at: string;
  completed_at: string | null;
  updated_at: string;
}

interface PlayerRow {
  player_id: string;
  display_name: string;
  created_at: string;
  last_seen_at: string;
}

interface KnowledgeChapterRow {
  id: string;
  subject: string;
  title: string;
  description: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

interface KnowledgeLessonRow {
  id: string;
  subject: string;
  chapter_id: string;
  lesson_key: string | null;
  title: string;
  summary: string;
  importance: string;
  source_note: string;
  sort_order: number;
  status: string;
  content_md: string;
  published_title: string | null;
  published_summary: string | null;
  published_importance: string | null;
  published_source_note: string | null;
  published_content_md: string | null;
  published_version: number;
  current_version: number;
  has_unpublished_changes: number;
  is_published: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

interface KnowledgeVersionRow {
  version_id: string;
  lesson_id: string;
  version_number: number;
  status: string;
  title: string;
  summary: string;
  importance: string;
  source_note: string;
  content_md: string;
  change_note: string;
  created_at: string;
}

interface FeedbackRow {
  id: string;
  player_id: string;
  sender_name: string;
  category: string;
  subject: string;
  title: string;
  content: string;
  drive_url: string | null;
  status: string;
  created_at: Date | string;
  updated_at: Date | string;
}

interface NotificationRow {
  id: string;
  title: string;
  content: string;
  priority: string;
  target: string;
  status: string;
  is_pinned: boolean | number;
  created_at: Date | string;
  updated_at: Date | string;
  published_at: Date | string | null;
}

interface AdminNotificationRow extends NotificationRow {
  read_count: string | number;
}

interface StudentNotificationRow extends NotificationRow {
  read_at: Date | string | null;
}

const VN_OFFSET_MS = 7 * 60 * 60 * 1000;

function getPeriodStartIso(period: LeaderboardPeriod, nowMs = Date.now()): string | null {
  if (period === 'all') return null;
  const shifted = new Date(nowMs + VN_OFFSET_MS);
  const year = shifted.getUTCFullYear();
  const month = shifted.getUTCMonth();
  const date = shifted.getUTCDate();
  if (period === 'day') {
    return new Date(Date.UTC(year, month, date) - VN_OFFSET_MS).toISOString();
  }
  const daysSinceMonday = (shifted.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(year, month, date - daysSinceMonday) - VN_OFFSET_MS).toISOString();
}

function rowToQuestion(row: QuestionRow): Question {
  return {
    id: row.id,
    subject: normalizeSubjectId(row.subject),
    lesson: row.lesson as LessonId,
    questionType: row.question_type as QuestionType,
    questionText: row.question_text,
    passage: row.passage,
    options: row.options_json ? JSON.parse(row.options_json) : null,
    statements: row.statements_json ? JSON.parse(row.statements_json) : null,
    shortAnswerConfig: row.short_answer_config_json
      ? (JSON.parse(row.short_answer_config_json) as ShortAnswerConfig)
      : null,
    media: row.media_json ? (JSON.parse(row.media_json) as QuestionMediaItem[]) : null,
    correctAnswer: JSON.parse(row.correct_answer_json),
    explanation: row.explanation,
    difficulty: row.difficulty as DifficultyLevel,
    source: row.source as QuestionSource,
    sourceRef: row.source_ref,
    reviewStatus: row.review_status as ReviewStatus,
    reviewNote: row.review_note,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function rowToAttemptSummary(row: AttemptRow): AttemptSummary {
  return {
    attemptId: row.attempt_id,
    playerId: row.player_id,
    displayName: row.display_name,
    subject: normalizeSubjectId(row.subject),
    lessonFilter: (row.lesson_filter as LessonId | null) ?? null,
    questionTypeFilter: (row.question_type_filter as QuestionTypeFilter | null) ?? null,
    knowledgeLessonId: row.knowledge_lesson_id ?? null,
    status: row.status as AttemptSummary['status'],
    correctCount: Number(row.correct_count),
    wrongCount: Number(row.wrong_count),
    partialCount: Number(row.partial_count),
    totalQuestions: Number(row.total_questions),
    answeredCount: Number(row.answered_count),
    tfStatementsCorrect: Number(row.tf_statements_correct),
    tfStatementsTotal: Number(row.tf_statements_total),
    accuracyPoints: Number(row.accuracy_points),
    maxAccuracyPoints: Number(row.max_accuracy_points),
    speedBonus: Number(row.speed_bonus),
    accuracyPercent: Number(row.accuracy_percent),
    score: Number(row.score),
    completionTime: Number(row.completion_time),
    startedAt: row.started_at,
    completedAt: row.completed_at,
  };
}

function rowToKnowledgeChapter(row: KnowledgeChapterRow): KnowledgeChapter {
  return {
    id: row.id,
    subject: normalizeSubjectId(row.subject),
    title: row.title,
    description: row.description,
    sortOrder: Number(row.sort_order),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function rowToKnowledgeVersion(row: KnowledgeVersionRow): KnowledgeLessonVersion {
  return {
    versionId: row.version_id,
    lessonId: row.lesson_id,
    versionNumber: Number(row.version_number),
    status: row.status as KnowledgeStatus,
    title: row.title,
    summary: row.summary,
    importance: row.importance as KnowledgeImportance,
    sourceNote: row.source_note,
    contentMd: row.content_md,
    changeNote: row.change_note,
    createdAt: row.created_at,
  };
}

function rowToFeedback(row: FeedbackRow): FeedbackItem {
  return {
    id: row.id,
    playerId: row.player_id,
    senderName: row.sender_name,
    category: row.category as FeedbackCategory,
    subject: row.subject as FeedbackSubject,
    title: row.title,
    content: row.content,
    driveUrl: row.drive_url ?? null,
    status: row.status as FeedbackStatus,
    createdAt:
      row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
    updatedAt:
      row.updated_at instanceof Date ? row.updated_at.toISOString() : String(row.updated_at),
  };
}

function escapeSqlLikePattern(raw: string): string {
  return raw.replace(/[\\%_]/g, (m) => `\\${m}`);
}

function toIsoStringSafe(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

function rowToAdminNotification(row: AdminNotificationRow): AdminNotificationItem {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    priority: row.priority as NotificationPriority,
    target: row.target as NotificationTarget,
    status: row.status as NotificationStatus,
    isPinned: Boolean(row.is_pinned),
    readCount: Number(row.read_count ?? 0),
    createdAt: toIsoStringSafe(row.created_at),
    updatedAt: toIsoStringSafe(row.updated_at),
    publishedAt: row.published_at ? toIsoStringSafe(row.published_at) : null,
  };
}

function rowToStudentNotification(row: StudentNotificationRow): StudentNotificationItem {
  const createdAt = toIsoStringSafe(row.created_at);
  const publishedAt = row.published_at ? toIsoStringSafe(row.published_at) : createdAt;
  const readAt = row.read_at ? toIsoStringSafe(row.read_at) : null;
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    preview: buildNotificationPreview(row.content),
    priority: row.priority as NotificationPriority,
    target: row.target as NotificationTarget,
    isPinned: Boolean(row.is_pinned),
    authorName: 'Quản trị viên',
    publishedAt,
    createdAt,
    updatedAt: toIsoStringSafe(row.updated_at),
    isRead: Boolean(readAt),
    readAt,
  };
}

export function buildPgPoolConfig(databaseUrl: string) {
  const isLocal =
    databaseUrl.includes('localhost') ||
    databaseUrl.includes('127.0.0.1') ||
    process.env.PGSSLMODE === 'disable';
  return {
    connectionString: databaseUrl,
    ssl: isLocal ? false : { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 15_000,
    keepAlive: true,
    keepAliveInitialDelayMillis: 10_000,
  };
}

export interface PgQuizStoreOptions {
  databaseUrl: string;
  directDatabaseUrl?: string;
  seedPath: string;
  geoSeedPath?: string;
  chemSeedPath?: string;
  bioSeedPath?: string;
  knowledgeSeedPath?: string;
  chemKnowledgeSeedPath?: string;
  bioKnowledgeSeedPath?: string;
  chemEssaysSeedPath?: string;
  bioEssaysSeedPath?: string;
  historyRecallSeedPath?: string;
  defaultAccessCode: string;
  defaultAdminPassword: string;
}

export class PgQuizStore implements QuizStoreLike {
  readonly driver = 'postgres' as const;
  private readonly pool: Pool;
  private readonly options: PgQuizStoreOptions;
  private initialized = false;
  private readonly subjectActivityCache = new Set<string>();

  constructor(options: PgQuizStoreOptions) {
    this.options = options;
    this.pool = new Pool(buildPgPoolConfig(options.databaseUrl));
    this.pool.on('error', (err) => {
      console.error('PostgreSQL pool idle client error:', err);
    });
  }

  async init(): Promise<void> {
    if (this.initialized) return;
    await this.migrate();
    await this.seedDefaults();
    this.initialized = true;
  }

  async close(): Promise<void> {
    await this.pool.end();
  }

  private async withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const result = await fn(client);
      await client.query('COMMIT');
      return result;
    } catch (err) {
      try {
        await client.query('ROLLBACK');
      } catch {
        // Ignore rollback failure
      }
      throw err;
    } finally {
      client.release();
    }
  }

  private async migrate(): Promise<void> {
    // Per Neon best practices: run DDL schema migrations on direct (unpooled) URL when available.
    const migrationPool =
      this.options.directDatabaseUrl &&
      this.options.directDatabaseUrl !== this.options.databaseUrl
        ? new Pool(buildPgPoolConfig(this.options.directDatabaseUrl))
        : null;
    if (migrationPool) {
      migrationPool.on('error', (err) => {
        console.error('PostgreSQL migration pool idle client error:', err);
      });
    }
    const targetPool = migrationPool ?? this.pool;
    try {
      await targetPool.query(`
      CREATE TABLE IF NOT EXISTS players (
        player_id TEXT PRIMARY KEY,
        display_name TEXT NOT NULL,
        created_at TEXT NOT NULL,
        last_seen_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS questions (
        id TEXT PRIMARY KEY,
        subject TEXT NOT NULL DEFAULT 'lich-su-12',
        lesson TEXT NOT NULL,
        question_type TEXT NOT NULL,
        question_text TEXT NOT NULL,
        passage TEXT,
        options_json TEXT,
        statements_json TEXT,
        short_answer_config_json TEXT,
        media_json TEXT,
        correct_answer_json TEXT NOT NULL,
        explanation TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        source TEXT NOT NULL,
        source_ref TEXT NOT NULL,
        review_status TEXT NOT NULL DEFAULT 'approved',
        review_note TEXT,
        is_deleted INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      ALTER TABLE questions ADD COLUMN IF NOT EXISTS short_answer_config_json TEXT;
      ALTER TABLE questions ADD COLUMN IF NOT EXISTS media_json TEXT;

      CREATE INDEX IF NOT EXISTS idx_questions_active_status
        ON questions (is_deleted, review_status, lesson);
      CREATE INDEX IF NOT EXISTS idx_questions_subject_active
        ON questions (subject, is_deleted, review_status, lesson);

      CREATE TABLE IF NOT EXISTS attempts (
        attempt_id TEXT PRIMARY KEY,
        player_id TEXT NOT NULL REFERENCES players(player_id),
        display_name TEXT NOT NULL,
        subject TEXT NOT NULL DEFAULT 'lich-su-12',
        lesson_filter TEXT,
        question_type_filter TEXT,
        knowledge_lesson_id TEXT,
        status TEXT NOT NULL DEFAULT 'in_progress',
        selected_question_ids_json TEXT NOT NULL,
        question_snapshots_json TEXT NOT NULL,
        answers_json TEXT NOT NULL DEFAULT '{}',
        scoring_config_json TEXT NOT NULL,
        correct_count INTEGER NOT NULL DEFAULT 0,
        partial_count INTEGER NOT NULL DEFAULT 0,
        wrong_count INTEGER NOT NULL DEFAULT 0,
        answered_count INTEGER NOT NULL DEFAULT 0,
        total_questions INTEGER NOT NULL,
        tf_statements_correct INTEGER NOT NULL DEFAULT 0,
        tf_statements_total INTEGER NOT NULL DEFAULT 0,
        accuracy_points DOUBLE PRECISION NOT NULL DEFAULT 0,
        max_accuracy_points DOUBLE PRECISION NOT NULL DEFAULT 0,
        speed_bonus DOUBLE PRECISION NOT NULL DEFAULT 0,
        accuracy_percent DOUBLE PRECISION NOT NULL DEFAULT 0,
        score DOUBLE PRECISION NOT NULL DEFAULT 0,
        completion_time INTEGER NOT NULL DEFAULT 0,
        started_at TEXT NOT NULL,
        completed_at TEXT,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_attempts_player
        ON attempts (player_id, status, started_at DESC);
      CREATE INDEX IF NOT EXISTS idx_attempts_leaderboard
        ON attempts (status, score DESC, completion_time ASC, completed_at ASC);
      CREATE INDEX IF NOT EXISTS idx_attempts_subject_leaderboard
        ON attempts (subject, status, score DESC, completion_time ASC, completed_at ASC);

      CREATE TABLE IF NOT EXISTS app_settings (
        key TEXT PRIMARY KEY,
        value_json TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS knowledge_chapters (
        id TEXT PRIMARY KEY,
        subject TEXT NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_knowledge_chapters_subject
        ON knowledge_chapters (subject, sort_order ASC);

      CREATE TABLE IF NOT EXISTS knowledge_lessons (
        id TEXT PRIMARY KEY,
        subject TEXT NOT NULL,
        chapter_id TEXT NOT NULL REFERENCES knowledge_chapters(id),
        lesson_key TEXT,
        title TEXT NOT NULL,
        summary TEXT NOT NULL DEFAULT '',
        importance TEXT NOT NULL DEFAULT 'trong_tam',
        source_note TEXT NOT NULL DEFAULT '',
        sort_order INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'draft',
        content_md TEXT NOT NULL DEFAULT '',
        published_title TEXT,
        published_summary TEXT,
        published_importance TEXT,
        published_source_note TEXT,
        published_content_md TEXT,
        published_version INTEGER NOT NULL DEFAULT 0,
        current_version INTEGER NOT NULL DEFAULT 1,
        has_unpublished_changes INTEGER NOT NULL DEFAULT 0,
        is_published INTEGER NOT NULL DEFAULT 0,
        published_at TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_knowledge_lessons_subject
        ON knowledge_lessons (subject, chapter_id, sort_order ASC);
      CREATE INDEX IF NOT EXISTS idx_knowledge_lessons_published
        ON knowledge_lessons (subject, is_published, sort_order ASC);

      CREATE TABLE IF NOT EXISTS knowledge_lesson_versions (
        version_id TEXT PRIMARY KEY,
        lesson_id TEXT NOT NULL REFERENCES knowledge_lessons(id) ON DELETE CASCADE,
        version_number INTEGER NOT NULL,
        status TEXT NOT NULL,
        title TEXT NOT NULL,
        summary TEXT NOT NULL DEFAULT '',
        importance TEXT NOT NULL DEFAULT 'trong_tam',
        source_note TEXT NOT NULL DEFAULT '',
        content_md TEXT NOT NULL,
        change_note TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_knowledge_versions_lesson
        ON knowledge_lesson_versions (lesson_id, version_number DESC);

      CREATE TABLE IF NOT EXISTS player_lesson_progress (
        player_id TEXT NOT NULL REFERENCES players(player_id),
        lesson_id TEXT NOT NULL REFERENCES knowledge_lessons(id) ON DELETE CASCADE,
        is_completed INTEGER NOT NULL DEFAULT 0,
        is_bookmarked INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (player_id, lesson_id)
      );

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
          subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12', 'both', 'none')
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

      CREATE INDEX IF NOT EXISTS idx_student_feedback_created_at
        ON student_feedback (created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_student_feedback_status_created
        ON student_feedback (status, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_student_feedback_subject_category
        ON student_feedback (subject, category, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_student_feedback_player_created
        ON student_feedback (player_id, created_at DESC);

      CREATE TABLE IF NOT EXISTS notifications (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL CHECK (char_length(title) BETWEEN 3 AND 160),
        content TEXT NOT NULL CHECK (char_length(content) BETWEEN 5 AND 5000),
        priority TEXT NOT NULL DEFAULT 'normal' CHECK (
          priority IN ('normal', 'important', 'urgent')
        ),
        target TEXT NOT NULL DEFAULT 'all' CHECK (
          target IN ('all', 'lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12')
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
        subject TEXT NOT NULL CHECK (subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12')),
        last_active_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        PRIMARY KEY (player_id, subject)
      );

      CREATE INDEX IF NOT EXISTS idx_notifications_published_feed
        ON notifications (status, is_pinned DESC, published_at DESC, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_notifications_target_status
        ON notifications (target, status, published_at DESC);
      CREATE INDEX IF NOT EXISTS idx_notifications_priority_status
        ON notifications (priority, status, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_notification_reads_player
        ON notification_reads (player_id, notification_id);
      CREATE INDEX IF NOT EXISTS idx_notification_reads_notification
        ON notification_reads (notification_id);
      CREATE INDEX IF NOT EXISTS idx_player_subject_activity_subject
        ON player_subject_activity (subject, player_id);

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

      CREATE TABLE IF NOT EXISTS chemistry_essays (
        id TEXT PRIMARY KEY,
        subject TEXT NOT NULL DEFAULT 'hoa-hoc-12',
        lesson TEXT NOT NULL,
        exam_ref TEXT NOT NULL DEFAULT '',
        title TEXT NOT NULL,
        problem_md TEXT NOT NULL,
        media_json TEXT NOT NULL DEFAULT '[]',
        steps_json TEXT NOT NULL,
        full_solution_md TEXT NOT NULL,
        difficulty TEXT NOT NULL DEFAULT 'thong_hieu',
        sort_order INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_chemistry_essays_subject_order
        ON chemistry_essays (subject, status, sort_order ASC, id ASC);
      CREATE INDEX IF NOT EXISTS idx_chemistry_essays_lesson
        ON chemistry_essays (subject, lesson, sort_order ASC);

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
    `);
    } finally {
      if (migrationPool) {
        await migrationPool.end();
      }
    }
  }

  private async seedDefaults(): Promise<void> {
    const now = new Date().toISOString();
    const insertSettingSql =
      'INSERT INTO app_settings (key, value_json, updated_at) VALUES ($1, $2, $3) ON CONFLICT (key) DO NOTHING';
    await this.pool.query(insertSettingSql, [
      'access_code_hash',
      JSON.stringify(hashSecret(this.options.defaultAccessCode)),
      now,
    ]);
    await this.pool.query(insertSettingSql, [
      'admin_password_hash',
      JSON.stringify(hashSecret(this.options.defaultAdminPassword)),
      now,
    ]);
    await this.pool.query(insertSettingSql, [
      'scoring_config',
      JSON.stringify(DEFAULT_SCORING_CONFIG),
      now,
    ]);

    const histCount = await this.pool.query<{ total: string }>(
      "SELECT COUNT(*) as total FROM questions WHERE subject = 'lich-su-12'",
    );
    if (Number(histCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(this.options.seedPath)) {
      const seedData = JSON.parse(fs.readFileSync(this.options.seedPath, 'utf8')) as Question[];
      await this.bulkUpsertQuestions(seedData);
    }

    const geoSeedPath =
      this.options.geoSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-geography-questions.json');
    const geoCount = await this.pool.query<{ total: string }>(
      "SELECT COUNT(*) as total FROM questions WHERE subject = 'dia-ly-12'",
    );
    if (Number(geoCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(geoSeedPath)) {
      const geoSeedData = JSON.parse(fs.readFileSync(geoSeedPath, 'utf8')) as Question[];
      if (geoSeedData.length > 0) {
        await this.bulkUpsertQuestions(geoSeedData);
      }
    }

    const chemSeedPath =
      this.options.chemSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-chemistry-questions.json');
    const chemCount = await this.pool.query<{ total: string }>(
      "SELECT COUNT(*) as total FROM questions WHERE subject = 'hoa-hoc-12'",
    );
    if (Number(chemCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(chemSeedPath)) {
      const chemSeedData = JSON.parse(fs.readFileSync(chemSeedPath, 'utf8')) as Question[];
      if (chemSeedData.length > 0) {
        await this.bulkUpsertQuestions(chemSeedData);
      }
    }

    const bioSeedPath =
      this.options.bioSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-biology-questions.json');
    const bioCount = await this.pool.query<{ total: string }>(
      "SELECT COUNT(*) as total FROM questions WHERE subject = 'sinh-hoc-12'",
    );
    if (Number(bioCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(bioSeedPath)) {
      const bioSeedData = JSON.parse(fs.readFileSync(bioSeedPath, 'utf8')) as Question[];
      if (bioSeedData.length > 0) {
        await this.bulkUpsertQuestions(bioSeedData);
      }
    }

    const knowledgeSeedPath =
      this.options.knowledgeSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-knowledge.json');
    const lessonCount = await this.pool.query<{ total: string }>(
      'SELECT COUNT(*) as total FROM knowledge_lessons',
    );
    if (Number(lessonCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(knowledgeSeedPath)) {
      const payload = JSON.parse(
        fs.readFileSync(knowledgeSeedPath, 'utf8'),
      ) as KnowledgeSeedPayload;
      await this.seedKnowledgePayload(payload);
    }

    const chemKnowledgeSeedPath =
      this.options.chemKnowledgeSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-chemistry-knowledge.json');
    const chemLessonCount = await this.pool.query<{ total: string }>(
      "SELECT COUNT(*) as total FROM knowledge_lessons WHERE subject = 'hoa-hoc-12'",
    );
    if (Number(chemLessonCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(chemKnowledgeSeedPath)) {
      const chemKnowledgePayload = JSON.parse(
        fs.readFileSync(chemKnowledgeSeedPath, 'utf8'),
      ) as KnowledgeSeedPayload;
      await this.seedKnowledgePayload(chemKnowledgePayload);
    }

    const bioKnowledgeSeedPath =
      this.options.bioKnowledgeSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-biology-knowledge.json');
    const bioLessonCount = await this.pool.query<{ total: string }>(
      "SELECT COUNT(*) as total FROM knowledge_lessons WHERE subject = 'sinh-hoc-12'",
    );
    if (Number(bioLessonCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(bioKnowledgeSeedPath)) {
      const bioKnowledgePayload = JSON.parse(
        fs.readFileSync(bioKnowledgeSeedPath, 'utf8'),
      ) as KnowledgeSeedPayload;
      await this.seedKnowledgePayload(bioKnowledgePayload);
    }

    const chemEssaysSeedPath =
      this.options.chemEssaysSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-chemistry-essays.json');
    const essayCount = await this.pool.query<{ total: string }>(
      "SELECT COUNT(*) as total FROM chemistry_essays WHERE subject = 'hoa-hoc-12'",
    );
    if (Number(essayCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(chemEssaysSeedPath)) {
      const essays = JSON.parse(
        fs.readFileSync(chemEssaysSeedPath, 'utf8'),
      ) as AdminChemistryEssay[];
      if (essays.length > 0) {
        await this.withTransaction(async (client) => {
          for (const essay of essays) {
            await this.upsertAdminEssayWithClient(client, essay);
          }
        });
      }
    }

    const bioEssaysSeedPath =
      this.options.bioEssaysSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-biology-essays.json');
    const bioEssayCount = await this.pool.query<{ total: string }>(
      "SELECT COUNT(*) as total FROM chemistry_essays WHERE subject = 'sinh-hoc-12'",
    );
    if (Number(bioEssayCount.rows[0]?.total ?? 0) === 0 && fs.existsSync(bioEssaysSeedPath)) {
      const bioEssays = JSON.parse(
        fs.readFileSync(bioEssaysSeedPath, 'utf8'),
      ) as AdminChemistryEssay[];
      if (bioEssays.length > 0) {
        await this.withTransaction(async (client) => {
          for (const essay of bioEssays) {
            await this.upsertAdminEssayWithClient(client, essay);
          }
        });
      }
    }

    const historyRecallSeedPath =
      this.options.historyRecallSeedPath ??
      path.resolve(path.dirname(this.options.seedPath), 'seed-history-recall.json');
    if (fs.existsSync(historyRecallSeedPath)) {
      const historyEssays = JSON.parse(
        fs.readFileSync(historyRecallSeedPath, 'utf8'),
      ) as AdminHistoryEssay[];
      if (historyEssays.length > 0) {
        const existingRes = await this.pool.query<{ id: string }>(
          "SELECT id FROM chemistry_essays WHERE subject = 'lich-su-12'",
        );
        const existingIds = new Set(existingRes.rows.map((r) => r.id));
        const missingEssays = historyEssays.filter((e) => !existingIds.has(e.id));
        if (missingEssays.length > 0) {
          await this.withTransaction(async (client) => {
            for (const essay of missingEssays) {
              await this.insertHistoryEssayIfMissingWithClient(client, essay);
            }
          });
        }
      }
    }
  }

  // ==================== SETTINGS ====================
  private async getSetting<T>(key: string): Promise<T | null> {
    const res = await this.pool.query<{ value_json: string }>(
      'SELECT value_json FROM app_settings WHERE key = $1',
      [key],
    );
    if (!res.rows[0]) return null;
    return JSON.parse(res.rows[0].value_json) as T;
  }

  private async setSetting(key: string, value: unknown): Promise<void> {
    const now = new Date().toISOString();
    await this.pool.query(
      `INSERT INTO app_settings (key, value_json, updated_at)
       VALUES ($1, $2, $3)
       ON CONFLICT (key) DO UPDATE SET value_json = EXCLUDED.value_json, updated_at = EXCLUDED.updated_at`,
      [key, JSON.stringify(value), now],
    );
  }

  async getAccessCodeHash(): Promise<string> {
    return (await this.getSetting<string>('access_code_hash')) ?? '';
  }

  async setAccessCode(newCode: string): Promise<void> {
    await this.setSetting('access_code_hash', hashSecret(newCode));
  }

  async getAdminPasswordHash(): Promise<string> {
    return (await this.getSetting<string>('admin_password_hash')) ?? '';
  }

  async setAdminPassword(newPassword: string): Promise<void> {
    await this.setSetting('admin_password_hash', hashSecret(newPassword));
  }

  async getScoringConfig(): Promise<ScoringConfig> {
    return (await this.getSetting<ScoringConfig>('scoring_config')) ?? { ...DEFAULT_SCORING_CONFIG };
  }

  async setScoringConfig(config: ScoringConfig): Promise<ScoringConfig> {
    await this.setSetting('scoring_config', config);
    return config;
  }

  // ==================== PLAYERS ====================
  async createPlayer(displayName: string): Promise<PlayerSession> {
    const now = new Date().toISOString();
    const playerId = crypto.randomUUID();
    await this.pool.query(
      'INSERT INTO players (player_id, display_name, created_at, last_seen_at) VALUES ($1, $2, $3, $4)',
      [playerId, displayName, now, now],
    );
    return { playerId, displayName, createdAt: now };
  }

  async getPlayer(playerId: string): Promise<PlayerSession | null> {
    const res = await this.pool.query<PlayerRow>(
      'SELECT player_id, display_name, created_at, last_seen_at FROM players WHERE player_id = $1',
      [playerId],
    );
    const row = res.rows[0];
    if (!row) return null;
    return {
      playerId: row.player_id,
      displayName: row.display_name,
      createdAt: row.created_at,
    };
  }

  async updatePlayerName(playerId: string, displayName: string): Promise<PlayerSession | null> {
    const now = new Date().toISOString();
    const res = await this.pool.query(
      'UPDATE players SET display_name = $1, last_seen_at = $2 WHERE player_id = $3',
      [displayName, now, playerId],
    );
    if ((res.rowCount ?? 0) === 0) return null;
    return this.getPlayer(playerId);
  }

  async touchPlayer(playerId: string): Promise<void> {
    await this.pool.query('UPDATE players SET last_seen_at = $1 WHERE player_id = $2', [
      new Date().toISOString(),
      playerId,
    ]);
  }

  // ==================== QUESTIONS ====================
  async getApprovedQuestions(
    subject: SubjectId = 'lich-su-12',
    options?: { lesson?: LessonId | null; questionType?: QuestionTypeFilter },
  ): Promise<Question[]> {
    const clauses = ["is_deleted = 0", "review_status = 'approved'", 'subject = $1'];
    const params: string[] = [subject];
    if (options?.lesson) {
      params.push(options.lesson);
      clauses.push(`lesson = $${params.length}`);
    }
    if (options?.questionType && options.questionType !== 'all') {
      params.push(options.questionType);
      clauses.push(`question_type = $${params.length}`);
    }
    const res = await this.pool.query<QuestionRow>(
      `SELECT * FROM questions WHERE ${clauses.join(' AND ')} ORDER BY id ASC`,
      params,
    );
    return res.rows.map(rowToQuestion);
  }

  async getLessonQuestionCounts(subject: SubjectId): Promise<Record<string, LessonQuestionCounts>> {
    const res = await this.pool.query<{ lesson: string; question_type: string; total: string }>(
      `SELECT lesson, question_type, COUNT(*) as total FROM questions
       WHERE is_deleted = 0 AND review_status = 'approved' AND subject = $1
       GROUP BY lesson, question_type`,
      [subject],
    );
    const map: Record<string, LessonQuestionCounts> = {};
    for (const r of res.rows) {
      const cnt = Number(r.total);
      if (!map[r.lesson]) map[r.lesson] = { total: 0, mcq: 0, trueFalse: 0, shortAnswer: 0 };
      map[r.lesson].total += cnt;
      if (r.question_type === 'mcq') map[r.lesson].mcq += cnt;
      else if (r.question_type === 'true_false') map[r.lesson].trueFalse += cnt;
      else if (r.question_type === 'short_answer') map[r.lesson].shortAnswer += cnt;
    }
    return map;
  }

  async getApprovedCount(subject: SubjectId = 'lich-su-12'): Promise<number> {
    const res = await this.pool.query<{ total: string }>(
      `SELECT COUNT(*) as total FROM questions
       WHERE is_deleted = 0 AND review_status = 'approved' AND subject = $1`,
      [subject],
    );
    return Number(res.rows[0]?.total ?? 0);
  }

  async getSubjectCounts(): Promise<SubjectCounts> {
    const res = await this.pool.query<{ subject: string; total: string }>(
      `SELECT subject, COUNT(*) as total FROM questions
       WHERE is_deleted = 0 AND review_status = 'approved'
       GROUP BY subject`,
    );
    const counts: SubjectCounts = {
      'lich-su-12': 0,
      'dia-ly-12': 0,
      'hoa-hoc-12': 0,
      'sinh-hoc-12': 0,
    };
    for (const r of res.rows) {
      if (
        r.subject === 'lich-su-12' ||
        r.subject === 'dia-ly-12' ||
        r.subject === 'hoa-hoc-12' ||
        r.subject === 'sinh-hoc-12'
      ) {
        counts[r.subject] = Number(r.total);
      }
    }
    return counts;
  }

  async getQuestionById(id: string, includeDeleted = false): Promise<Question | null> {
    const sql = includeDeleted
      ? 'SELECT * FROM questions WHERE id = $1'
      : 'SELECT * FROM questions WHERE id = $1 AND is_deleted = 0';
    const res = await this.pool.query<QuestionRow>(sql, [id]);
    return res.rows[0] ? rowToQuestion(res.rows[0]) : null;
  }

  async listQuestions(filter: QuestionFilter = {}): Promise<Question[]> {
    const clauses = ['is_deleted = 0'];
    const params: string[] = [];

    if (filter.subject && filter.subject !== 'all') {
      params.push(filter.subject);
      clauses.push(`subject = $${params.length}`);
    }
    if (filter.lesson && filter.lesson !== 'all') {
      params.push(filter.lesson);
      clauses.push(`lesson = $${params.length}`);
    }
    if (filter.questionType && filter.questionType !== 'all') {
      params.push(filter.questionType);
      clauses.push(`question_type = $${params.length}`);
    }
    if (filter.difficulty && filter.difficulty !== 'all') {
      params.push(filter.difficulty);
      clauses.push(`difficulty = $${params.length}`);
    }
    if (filter.source && filter.source !== 'all') {
      params.push(filter.source);
      clauses.push(`source = $${params.length}`);
    }
    if (filter.reviewStatus && filter.reviewStatus !== 'all') {
      params.push(filter.reviewStatus);
      clauses.push(`review_status = $${params.length}`);
    }
    if (filter.search && filter.search.trim().length > 0) {
      params.push(`%${filter.search.trim().toLowerCase()}%`);
      const p = `$${params.length}`;
      clauses.push(
        `(LOWER(id) LIKE ${p} OR LOWER(question_text) LIKE ${p} OR LOWER(COALESCE(passage, '')) LIKE ${p} OR LOWER(source_ref) LIKE ${p})`,
      );
    }

    const sql = `SELECT * FROM questions WHERE ${clauses.join(' AND ')} ORDER BY subject ASC, review_status ASC, lesson ASC, id ASC`;
    const res = await this.pool.query<QuestionRow>(sql, params);
    return res.rows.map(rowToQuestion);
  }

  async getAllActiveQuestionIds(): Promise<Set<string>> {
    const res = await this.pool.query<{ id: string }>(
      'SELECT id FROM questions WHERE is_deleted = 0',
    );
    return new Set(res.rows.map((r) => r.id));
  }

  async getBankStats(subject: SubjectId | 'all' = 'all'): Promise<BankStats> {
    const [all, subjectCounts] = await Promise.all([
      this.listQuestions({ subject }),
      this.getSubjectCounts(),
    ]);
    const approved = all.filter((q) => q.reviewStatus === 'approved');
    const needsReview = all.filter((q) => q.reviewStatus === 'needs_review');

    const byLesson: BankStats['byLesson'] = {};
    for (const q of all) {
      if (!byLesson[q.lesson]) {
        byLesson[q.lesson] = {
          approved: 0,
          mcq: 0,
          trueFalse: 0,
          shortAnswer: 0,
          needsReview: 0,
        };
      }
      if (q.reviewStatus === 'approved') {
        byLesson[q.lesson].approved += 1;
        if (q.questionType === 'mcq') byLesson[q.lesson].mcq += 1;
        else if (q.questionType === 'true_false') byLesson[q.lesson].trueFalse += 1;
        else byLesson[q.lesson].shortAnswer += 1;
      } else {
        byLesson[q.lesson].needsReview += 1;
      }
    }

    return {
      totalActive: all.length,
      approvedTotal: approved.length,
      needsReviewTotal: needsReview.length,
      approvedMcq: approved.filter((q) => q.questionType === 'mcq').length,
      approvedTrueFalse: approved.filter((q) => q.questionType === 'true_false').length,
      approvedShortAnswer: approved.filter((q) => q.questionType === 'short_answer').length,
      subjectCounts,
      byLesson,
      byDifficulty: {
        nhan_biet: approved.filter((q) => q.difficulty === 'nhan_biet').length,
        thong_hieu: approved.filter((q) => q.difficulty === 'thong_hieu').length,
        van_dung: approved.filter((q) => q.difficulty === 'van_dung').length,
      },
      bySource: {
        de_cuong: approved.filter((q) => q.source === 'de_cuong').length,
        bo_sung: approved.filter((q) => q.source === 'bo_sung').length,
      },
    };
  }

  async generateQuestionId(subject: SubjectId, lesson: LessonId): Promise<string> {
    let prefix: string;
    if (subject === 'lich-su-12') {
      const lessonNum = lesson.replace('bai-', '');
      prefix = `LS12-B${lessonNum}-`;
    } else if (subject === 'hoa-hoc-12') {
      const baiMatch = lesson.match(/^hoa-bai-(\d+)$/);
      const code = baiMatch ? `B${baiMatch[1]}` : 'KH';
      prefix = `HH12-${code}-`;
    } else if (subject === 'sinh-hoc-12') {
      const baiMatch = lesson.match(/^sinh-bai-(\d+)$/);
      const code = baiMatch ? `B${baiMatch[1].padStart(2, '0')}` : 'KH';
      prefix = `SH12-${code}-`;
    } else {
      const slug = lesson
        .replace(/^dia-/, '')
        .replace(/[^a-z0-9]/gi, '')
        .slice(0, 4)
        .toUpperCase();
      prefix = `DL12-${slug || 'KHAC'}-`;
    }
    const res = await this.pool.query<{ id: string }>(
      'SELECT id FROM questions WHERE id LIKE $1',
      [`${prefix}%`],
    );
    let max = 0;
    for (const r of res.rows) {
      const m = r.id.match(/-(\d+)$/);
      if (m) {
        const n = Number.parseInt(m[1], 10);
        if (n > max) max = n;
      }
    }
    return `${prefix}${String(max + 1).padStart(3, '0')}`;
  }

  private async upsertQuestionWithClient(client: PoolClient, question: Question): Promise<void> {
    await client.query(
      `INSERT INTO questions (
        id, subject, lesson, question_type, question_text, passage,
        options_json, statements_json, short_answer_config_json, media_json,
        correct_answer_json, explanation,
        difficulty, source, source_ref, review_status, review_note,
        is_deleted, created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10,
        $11, $12,
        $13, $14, $15, $16, $17,
        0, $18, $19
      )
      ON CONFLICT (id) DO UPDATE SET
        subject = EXCLUDED.subject,
        lesson = EXCLUDED.lesson,
        question_type = EXCLUDED.question_type,
        question_text = EXCLUDED.question_text,
        passage = EXCLUDED.passage,
        options_json = EXCLUDED.options_json,
        statements_json = EXCLUDED.statements_json,
        short_answer_config_json = EXCLUDED.short_answer_config_json,
        media_json = EXCLUDED.media_json,
        correct_answer_json = EXCLUDED.correct_answer_json,
        explanation = EXCLUDED.explanation,
        difficulty = EXCLUDED.difficulty,
        source = EXCLUDED.source,
        source_ref = EXCLUDED.source_ref,
        review_status = EXCLUDED.review_status,
        review_note = EXCLUDED.review_note,
        is_deleted = 0,
        updated_at = EXCLUDED.updated_at`,
      [
        question.id,
        question.subject,
        question.lesson,
        question.questionType,
        question.questionText,
        question.passage,
        question.options ? JSON.stringify(question.options) : null,
        question.statements ? JSON.stringify(question.statements) : null,
        question.shortAnswerConfig ? JSON.stringify(question.shortAnswerConfig) : null,
        question.media && question.media.length > 0 ? JSON.stringify(question.media) : null,
        JSON.stringify(question.correctAnswer),
        question.explanation,
        question.difficulty,
        question.source,
        question.sourceRef,
        question.reviewStatus,
        question.reviewNote,
        question.createdAt,
        question.updatedAt,
      ],
    );
  }

  async upsertQuestion(question: Question): Promise<Question> {
    await this.withTransaction(async (client) => {
      await this.upsertQuestionWithClient(client, question);
    });
    return (await this.getQuestionById(question.id))!;
  }

  async bulkUpsertQuestions(questions: Question[]): Promise<{ created: number; updated: number }> {
    return this.withTransaction(async (client) => {
      const existingRes = await client.query<{ id: string }>('SELECT id FROM questions');
      const existingIds = new Set(existingRes.rows.map((r) => r.id));
      let created = 0;
      let updated = 0;
      for (const q of questions) {
        if (existingIds.has(q.id)) updated += 1;
        else {
          created += 1;
          existingIds.add(q.id);
        }
        await this.upsertQuestionWithClient(client, q);
      }
      return { created, updated };
    });
  }

  async bulkUpdateQuestionReviewStatus(
    ids: string[],
    reviewStatus: ReviewStatus,
    reviewNote?: string | null,
  ): Promise<{ updatedCount: number; updatedIds: string[] }> {
    const uniqueIds = Array.from(new Set(ids.map((id) => id.trim()).filter(Boolean)));
    if (uniqueIds.length === 0) return { updatedCount: 0, updatedIds: [] };
    return this.withTransaction(async (client) => {
      const now = new Date().toISOString();
      const res =
        reviewNote !== undefined
          ? await client.query<{ id: string }>(
              `UPDATE questions
               SET review_status = $1, review_note = $2, updated_at = $3
               WHERE id = ANY($4::text[]) AND is_deleted = 0
               RETURNING id`,
              [reviewStatus, reviewNote, now, uniqueIds],
            )
          : await client.query<{ id: string }>(
              `UPDATE questions
               SET review_status = $1, updated_at = $2
               WHERE id = ANY($3::text[]) AND is_deleted = 0
               RETURNING id`,
              [reviewStatus, now, uniqueIds],
            );
      const updatedIds = res.rows.map((r) => r.id);
      return { updatedCount: updatedIds.length, updatedIds };
    });
  }

  async softDeleteQuestion(id: string): Promise<boolean> {
    const res = await this.pool.query(
      'UPDATE questions SET is_deleted = 1, updated_at = $1 WHERE id = $2 AND is_deleted = 0',
      [new Date().toISOString(), id],
    );
    return (res.rowCount ?? 0) > 0;
  }

  // ==================== ATTEMPTS ====================
  async createAttempt(
    player: PlayerSession,
    subject: SubjectId,
    questionCount: number,
    options?: {
      lesson?: LessonId | null;
      questionType?: QuestionTypeFilter;
      knowledgeLessonId?: string | null;
    },
  ): Promise<ActiveAttemptResponse> {
    return this.withTransaction(async (client) => {
      const lessonFilter = options?.lesson ?? null;
      const questionTypeFilter: QuestionTypeFilter = options?.questionType ?? 'all';
      const knowledgeLessonId = options?.knowledgeLessonId ?? null;

      const clauses = ["is_deleted = 0", "review_status = 'approved'", 'subject = $1'];
      const params: string[] = [subject];
      if (lessonFilter) {
        params.push(lessonFilter);
        clauses.push(`lesson = $${params.length}`);
      }
      if (questionTypeFilter !== 'all') {
        params.push(questionTypeFilter);
        clauses.push(`question_type = $${params.length}`);
      }
      const poolRes = await client.query<QuestionRow>(
        `SELECT * FROM questions WHERE ${clauses.join(' AND ')} ORDER BY id ASC`,
        params,
      );
      const pool = poolRes.rows.map(rowToQuestion);

      if (pool.length === 0) {
        if (lessonFilter) {
          throw new Error(
            'Bài học này hiện chưa có câu hỏi phù hợp với dạng câu hỏi đã chọn. Hãy chọn dạng "Cả hai" hoặc thêm câu hỏi trong trang Quản trị.',
          );
        }
        throw new Error(
          subject === 'dia-ly-12'
            ? 'Ngân hàng câu hỏi Địa lí 12 hiện chưa có dữ liệu chính thức. Vui lòng thêm hoặc nhập câu hỏi trong trang Quản trị.'
            : subject === 'hoa-hoc-12'
              ? 'Ngân hàng câu hỏi Hóa học 12 hiện chưa có dữ liệu phù hợp với bộ lọc đã chọn.'
              : subject === 'sinh-hoc-12'
                ? 'Ngân hàng câu hỏi Sinh học 12 hiện chưa có dữ liệu phù hợp với bộ lọc đã chọn.'
                : 'Ngân hàng câu hỏi hiện chưa có dữ liệu để tạo phiên luyện tập.',
        );
      }
      if (pool.length < questionCount) {
        throw new Error(
          `Ngân hàng lọc hiện chỉ có ${pool.length} câu đã duyệt, chưa đủ để tạo phiên ${questionCount} câu.`,
        );
      }

      const selected = pickRandomUnique(pool, questionCount);
      const selectedIds = selected.map((q) => q.id);

      const cfgRes = await client.query<{ value_json: string }>(
        "SELECT value_json FROM app_settings WHERE key = 'scoring_config'",
      );
      const scoringConfig: ScoringConfig = cfgRes.rows[0]
        ? JSON.parse(cfgRes.rows[0].value_json)
        : { ...DEFAULT_SCORING_CONFIG };

      const attemptId = crypto.randomUUID();
      const now = new Date().toISOString();
      const maxAccuracyPoints =
        Math.round(questionCount * scoringConfig.basePointsPerQuestion * 100) / 100;

      await client.query(
        `UPDATE attempts SET status = 'abandoned', updated_at = $1
         WHERE player_id = $2 AND status = 'in_progress'`,
        [now, player.playerId],
      );

      await client.query(
        `INSERT INTO attempts (
          attempt_id, player_id, display_name, subject,
          lesson_filter, question_type_filter, knowledge_lesson_id,
          status, selected_question_ids_json, question_snapshots_json, answers_json,
          scoring_config_json, total_questions, max_accuracy_points,
          started_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, 'in_progress', $8, $9, '{}', $10, $11, $12, $13, $14)`,
        [
          attemptId,
          player.playerId,
          player.displayName,
          subject,
          lessonFilter,
          questionTypeFilter,
          knowledgeLessonId,
          JSON.stringify(selectedIds),
          JSON.stringify(selected),
          JSON.stringify(scoringConfig),
          questionCount,
          maxAccuracyPoints,
          now,
          now,
        ],
      );

      const initialProgress = computeLiveProgress(selected, {}, scoringConfig);

      return {
        attemptId,
        playerId: player.playerId,
        displayName: player.displayName,
        subject,
        lessonFilter,
        questionTypeFilter,
        knowledgeLessonId,
        status: 'in_progress',
        totalQuestions: questionCount,
        selectedQuestionIds: selectedIds,
        questions: selected.map(toClientQuestion),
        answers: {},
        gradedItems: initialProgress.gradedItems,
        liveStats: initialProgress.liveStats,
        scoringConfig,
        startedAt: now,
        elapsedSeconds: 0,
      };
    });
  }

  async getActiveAttemptForPlayer(playerId: string): Promise<AttemptSummary | null> {
    const res = await this.pool.query<AttemptRow>(
      `SELECT * FROM attempts
       WHERE player_id = $1 AND status = 'in_progress'
       ORDER BY started_at DESC
       LIMIT 1`,
      [playerId],
    );
    const row = res.rows[0];
    if (!row) return null;
    const summary = rowToAttemptSummary(row);
    summary.completionTime = Math.max(
      0,
      Math.floor((Date.now() - Date.parse(row.started_at)) / 1000),
    );
    return summary;
  }

  async getRecentSubmittedAttempts(playerId: string, limit = 15): Promise<AttemptSummary[]> {
    const res = await this.pool.query<AttemptRow>(
      `SELECT * FROM attempts
       WHERE player_id = $1 AND status = 'submitted'
       ORDER BY completed_at DESC
       LIMIT $2`,
      [playerId, limit],
    );
    return res.rows.map(rowToAttemptSummary);
  }

  async getAttemptForOwner(
    attemptId: string,
    playerId: string,
  ): Promise<
    | { kind: 'not_found' }
    | { kind: 'forbidden' }
    | { kind: 'abandoned' }
    | { kind: 'in_progress'; data: ActiveAttemptResponse }
    | { kind: 'submitted'; data: SubmittedAttemptResponse }
  > {
    const res = await this.pool.query<AttemptRow>(
      'SELECT * FROM attempts WHERE attempt_id = $1',
      [attemptId],
    );
    const row = res.rows[0];
    if (!row) return { kind: 'not_found' };
    if (row.player_id !== playerId) return { kind: 'forbidden' };
    if (row.status === 'abandoned') return { kind: 'abandoned' };

    const snapshots = JSON.parse(row.question_snapshots_json) as Question[];
    const selectedIds = JSON.parse(row.selected_question_ids_json) as string[];
    const answers = JSON.parse(row.answers_json) as AnswersMap;
    const scoringConfig = JSON.parse(row.scoring_config_json) as ScoringConfig;

    if (row.status === 'in_progress') {
      const elapsedSeconds = Math.max(
        0,
        Math.floor((Date.now() - Date.parse(row.started_at)) / 1000),
      );
      const progress = computeLiveProgress(snapshots, answers, scoringConfig);
      return {
        kind: 'in_progress',
        data: {
          attemptId: row.attempt_id,
          playerId: row.player_id,
          displayName: row.display_name,
          subject: normalizeSubjectId(row.subject),
          lessonFilter: (row.lesson_filter as LessonId | null) ?? null,
          questionTypeFilter: (row.question_type_filter as QuestionTypeFilter | null) ?? null,
          knowledgeLessonId: row.knowledge_lesson_id ?? null,
          status: 'in_progress',
          totalQuestions: Number(row.total_questions),
          selectedQuestionIds: selectedIds,
          questions: snapshots.map(toClientQuestion),
          answers,
          gradedItems: progress.gradedItems,
          liveStats: progress.liveStats,
          scoringConfig,
          startedAt: row.started_at,
          elapsedSeconds,
        },
      };
    }

    const graded = gradeAttempt(snapshots, answers, Number(row.completion_time), scoringConfig, {
      onlyAnswered:
        Number(row.answered_count) > 0 && Number(row.total_questions) === Number(row.answered_count),
    });
    return {
      kind: 'submitted',
      data: {
        ...rowToAttemptSummary(row),
        status: 'submitted',
        selectedQuestionIds: graded.items.map((item) => item.id),
        answers,
        scoringConfig,
        items: graded.items,
      },
    };
  }

  async answerQuestion(
    attemptId: string,
    playerId: string,
    questionId: string,
    rawAnswer: unknown,
  ): Promise<
    | { status: 'ok'; data: AnswerQuestionResponse }
    | {
        status:
          | 'not_found'
          | 'forbidden'
          | 'closed'
          | 'question_not_found'
          | 'already_answered'
          | 'invalid_answer';
      }
  > {
    return this.withTransaction(async (client) => {
      const res = await client.query<AttemptRow>(
        'SELECT * FROM attempts WHERE attempt_id = $1 FOR UPDATE',
        [attemptId],
      );
      const row = res.rows[0];
      if (!row) return { status: 'not_found' };
      if (row.player_id !== playerId) return { status: 'forbidden' };
      if (row.status !== 'in_progress') return { status: 'closed' };

      const snapshots = JSON.parse(row.question_snapshots_json) as Question[];
      const question = snapshots.find((q) => q.id === questionId);
      if (!question) return { status: 'question_not_found' };

      const existingAnswers = JSON.parse(row.answers_json) as AnswersMap;
      const existingClean = sanitizeAnswerForQuestion(question, existingAnswers[questionId]);
      if (isQuestionAnswered(question, existingClean)) {
        return { status: 'already_answered' };
      }

      const cleanAnswer = sanitizeAnswerForQuestion(question, rawAnswer);
      if (!isQuestionAnswered(question, cleanAnswer)) {
        return { status: 'invalid_answer' };
      }

      existingAnswers[questionId] = cleanAnswer;
      const scoringConfig = JSON.parse(row.scoring_config_json) as ScoringConfig;
      const { gradedItems, liveStats } = computeLiveProgress(
        snapshots,
        existingAnswers,
        scoringConfig,
      );

      const now = new Date().toISOString();
      await client.query(
        `UPDATE attempts SET
          answers_json = $1,
          answered_count = $2,
          correct_count = $3,
          partial_count = $4,
          wrong_count = $5,
          tf_statements_correct = $6,
          tf_statements_total = $7,
          accuracy_points = $8,
          accuracy_percent = $9,
          score = $10,
          updated_at = $11
         WHERE attempt_id = $12 AND status = 'in_progress'`,
        [
          JSON.stringify(existingAnswers),
          liveStats.answeredCount,
          liveStats.correctCount,
          liveStats.partialCount,
          liveStats.wrongCount,
          liveStats.tfStatementsCorrect,
          liveStats.tfStatementsTotal,
          liveStats.accuracyPoints,
          liveStats.accuracyPercent,
          liveStats.score,
          now,
          attemptId,
        ],
      );

      return {
        status: 'ok',
        data: {
          item: gradedItems[questionId],
          liveStats,
          isSessionComplete: liveStats.answeredCount >= snapshots.length,
        },
      };
    });
  }

  async saveAttemptProgress(
    attemptId: string,
    playerId: string,
    rawAnswers: Record<string, unknown>,
  ): Promise<
    | { status: 'ok'; answeredCount: number; updatedAt: string }
    | { status: 'not_found' | 'forbidden' | 'closed' }
  > {
    return this.withTransaction(async (client) => {
      const res = await client.query<AttemptRow>(
        'SELECT * FROM attempts WHERE attempt_id = $1 FOR UPDATE',
        [attemptId],
      );
      const row = res.rows[0];
      if (!row) return { status: 'not_found' };
      if (row.player_id !== playerId) return { status: 'forbidden' };
      if (row.status !== 'in_progress') return { status: 'closed' };

      const snapshots = JSON.parse(row.question_snapshots_json) as Question[];
      const existingAnswers = JSON.parse(row.answers_json) as AnswersMap;
      const mergedAnswers: AnswersMap = {};
      let answeredCount = 0;

      for (const q of snapshots) {
        const locked = sanitizeAnswerForQuestion(q, existingAnswers[q.id]);
        if (isQuestionAnswered(q, locked)) {
          mergedAnswers[q.id] = locked;
          answeredCount += 1;
          continue;
        }
        const draft = sanitizeAnswerForQuestion(q, rawAnswers[q.id]);
        if (draft !== null && !isQuestionAnswered(q, draft)) {
          mergedAnswers[q.id] = draft;
        }
      }

      const now = new Date().toISOString();
      await client.query(
        `UPDATE attempts
         SET answers_json = $1, answered_count = $2, updated_at = $3
         WHERE attempt_id = $4 AND status = 'in_progress'`,
        [JSON.stringify(mergedAnswers), answeredCount, now, attemptId],
      );

      return { status: 'ok', answeredCount, updatedAt: now };
    });
  }

  async abandonAttempt(attemptId: string, playerId: string): Promise<boolean> {
    const res = await this.pool.query(
      `UPDATE attempts SET status = 'abandoned', updated_at = $1
       WHERE attempt_id = $2 AND player_id = $3 AND status = 'in_progress'`,
      [new Date().toISOString(), attemptId, playerId],
    );
    return (res.rowCount ?? 0) > 0;
  }

  async submitAttempt(
    attemptId: string,
    playerId: string,
  ): Promise<
    | { status: 'ok'; data: SubmittedAttemptResponse }
    | { status: 'not_found' | 'forbidden' | 'already_submitted' | 'abandoned' | 'no_answers' }
  > {
    return this.withTransaction(async (client) => {
      const res = await client.query<AttemptRow>(
        'SELECT * FROM attempts WHERE attempt_id = $1 FOR UPDATE',
        [attemptId],
      );
      const row = res.rows[0];
      if (!row) return { status: 'not_found' };
      if (row.player_id !== playerId) return { status: 'forbidden' };
      if (row.status === 'submitted') return { status: 'already_submitted' };
      if (row.status === 'abandoned') return { status: 'abandoned' };

      const snapshots = JSON.parse(row.question_snapshots_json) as Question[];
      const scoringConfig = JSON.parse(row.scoring_config_json) as ScoringConfig;
      const storedAnswers = JSON.parse(row.answers_json) as AnswersMap;
      const completedAt = new Date().toISOString();
      const completionTime = Math.max(
        1,
        Math.round((Date.parse(completedAt) - Date.parse(row.started_at)) / 1000),
      );

      const graded = gradeAttempt(snapshots, storedAnswers, completionTime, scoringConfig, {
        onlyAnswered: true,
      });

      if (graded.answeredCount === 0) {
        return { status: 'no_answers' };
      }

      const answeredIds = graded.items.map((item) => item.id);

      await client.query(
        `UPDATE attempts SET
          status = 'submitted',
          answers_json = $1,
          correct_count = $2,
          partial_count = $3,
          wrong_count = $4,
          answered_count = $5,
          total_questions = $6,
          tf_statements_correct = $7,
          tf_statements_total = $8,
          accuracy_points = $9,
          max_accuracy_points = $10,
          speed_bonus = $11,
          accuracy_percent = $12,
          score = $13,
          completion_time = $14,
          completed_at = $15,
          updated_at = $16
         WHERE attempt_id = $17 AND status = 'in_progress'`,
        [
          JSON.stringify(graded.cleanAnswers),
          graded.correctCount,
          graded.partialCount,
          graded.wrongCount,
          graded.answeredCount,
          graded.answeredCount,
          graded.tfStatementsCorrect,
          graded.tfStatementsTotal,
          graded.accuracyPoints,
          graded.maxAccuracyPoints,
          graded.speedBonus,
          graded.accuracyPercent,
          graded.score,
          completionTime,
          completedAt,
          completedAt,
          attemptId,
        ],
      );

      return {
        status: 'ok',
        data: {
          attemptId: row.attempt_id,
          playerId: row.player_id,
          displayName: row.display_name,
          subject: normalizeSubjectId(row.subject),
          lessonFilter: (row.lesson_filter as LessonId | null) ?? null,
          questionTypeFilter: (row.question_type_filter as QuestionTypeFilter | null) ?? null,
          knowledgeLessonId: row.knowledge_lesson_id ?? null,
          status: 'submitted',
          selectedQuestionIds: answeredIds,
          answers: graded.cleanAnswers,
          scoringConfig,
          correctCount: graded.correctCount,
          partialCount: graded.partialCount,
          wrongCount: graded.wrongCount,
          totalQuestions: graded.answeredCount,
          answeredCount: graded.answeredCount,
          tfStatementsCorrect: graded.tfStatementsCorrect,
          tfStatementsTotal: graded.tfStatementsTotal,
          accuracyPoints: graded.accuracyPoints,
          maxAccuracyPoints: graded.maxAccuracyPoints,
          speedBonus: graded.speedBonus,
          accuracyPercent: graded.accuracyPercent,
          score: graded.score,
          completionTime,
          startedAt: row.started_at,
          completedAt,
          items: graded.items,
        },
      };
    });
  }

  // ==================== LEADERBOARD ====================
  async getLeaderboard(
    period: LeaderboardPeriod,
    currentPlayerId: string | null,
    subject: SubjectId | 'all' = 'all',
    limit = 100,
  ): Promise<LeaderboardEntry[]> {
    const startIso = getPeriodStartIso(period);
    const clauses = ["status = 'submitted'"];
    const params: (string | number)[] = [];

    if (subject !== 'all') {
      params.push(subject);
      clauses.push(`subject = $${params.length}`);
    }
    if (startIso) {
      params.push(startIso);
      clauses.push(`completed_at >= $${params.length}`);
    }
    params.push(limit);
    const limitParam = `$${params.length}`;

    const res = await this.pool.query<{
      attempt_id: string;
      player_id: string;
      display_name: string;
      subject: string;
      score: number;
      accuracy_points: number;
      speed_bonus: number;
      accuracy_percent: number;
      correct_count: number;
      total_questions: number;
      completion_time: number;
      completed_at: string;
    }>(
      `SELECT attempt_id, player_id, display_name, subject, score, accuracy_points, speed_bonus,
              accuracy_percent, correct_count, total_questions, completion_time, completed_at
       FROM attempts
       WHERE ${clauses.join(' AND ')}
       ORDER BY score DESC, completion_time ASC, completed_at ASC, attempt_id ASC
       LIMIT ${limitParam}`,
      params,
    );

    return res.rows.map((row, index) => ({
      rank: index + 1,
      attemptId: row.attempt_id,
      playerId: row.player_id,
      displayName: row.display_name,
      subject: normalizeSubjectId(row.subject),
      score: Number(row.score),
      accuracyPoints: Number(row.accuracy_points),
      speedBonus: Number(row.speed_bonus),
      accuracyPercent: Number(row.accuracy_percent),
      correctCount: Number(row.correct_count),
      totalQuestions: Number(row.total_questions),
      completionTime: Number(row.completion_time),
      completedAt: row.completed_at,
      isCurrentPlayer: Boolean(currentPlayerId && row.player_id === currentPlayerId),
    }));
  }

  async getAdminLeaderboard(filter: {
    subject?: SubjectId | 'all';
    search?: string;
    limit?: number;
  }): Promise<{
    entries: LeaderboardEntry[];
    players: AdminLeaderboardPlayerSummary[];
  }> {
    const clauses = ["status = 'submitted'"];
    const params: (string | number)[] = [];

    if (filter.subject && filter.subject !== 'all') {
      params.push(filter.subject);
      clauses.push(`subject = $${params.length}`);
    }
    if (filter.search && filter.search.trim().length > 0) {
      params.push(`%${filter.search.trim().toLowerCase()}%`);
      const p = `$${params.length}`;
      clauses.push(`(LOWER(display_name) LIKE ${p} OR LOWER(player_id) LIKE ${p})`);
    }
    params.push(filter.limit ?? 300);
    const limitParam = `$${params.length}`;

    const res = await this.pool.query<{
      attempt_id: string;
      player_id: string;
      display_name: string;
      subject: string;
      score: number;
      accuracy_points: number;
      speed_bonus: number;
      accuracy_percent: number;
      correct_count: number;
      total_questions: number;
      completion_time: number;
      completed_at: string;
    }>(
      `SELECT attempt_id, player_id, display_name, subject, score, accuracy_points, speed_bonus,
              accuracy_percent, correct_count, total_questions, completion_time, completed_at
       FROM attempts
       WHERE ${clauses.join(' AND ')}
       ORDER BY score DESC, completion_time ASC, completed_at ASC, attempt_id ASC
       LIMIT ${limitParam}`,
      params,
    );

    const entries: LeaderboardEntry[] = res.rows.map((row, index) => ({
      rank: index + 1,
      attemptId: row.attempt_id,
      playerId: row.player_id,
      displayName: row.display_name,
      subject: normalizeSubjectId(row.subject),
      score: Number(row.score),
      accuracyPoints: Number(row.accuracy_points),
      speedBonus: Number(row.speed_bonus),
      accuracyPercent: Number(row.accuracy_percent),
      correctCount: Number(row.correct_count),
      totalQuestions: Number(row.total_questions),
      completionTime: Number(row.completion_time),
      completedAt: row.completed_at,
      isCurrentPlayer: false,
    }));

    const playerMap = new Map<string, AdminLeaderboardPlayerSummary>();
    for (const entry of entries) {
      const existing = playerMap.get(entry.playerId);
      if (!existing) {
        playerMap.set(entry.playerId, {
          playerId: entry.playerId,
          displayName: entry.displayName,
          attemptCount: 1,
          bestScore: entry.score,
          subjects: [entry.subject],
          latestCompletedAt: entry.completedAt,
        });
      } else {
        existing.attemptCount += 1;
        existing.bestScore = Math.max(existing.bestScore, entry.score);
        if (!existing.subjects.includes(entry.subject)) {
          existing.subjects.push(entry.subject);
        }
        if (entry.completedAt > existing.latestCompletedAt) {
          existing.latestCompletedAt = entry.completedAt;
          existing.displayName = entry.displayName;
        }
      }
    }

    const players = Array.from(playerMap.values()).sort(
      (a, b) => b.bestScore - a.bestScore || b.latestCompletedAt.localeCompare(a.latestCompletedAt),
    );
    return { entries, players };
  }

  async deleteSubmittedAttempt(attemptId: string): Promise<boolean> {
    return this.withTransaction(async (client) => {
      const res = await client.query(
        "DELETE FROM attempts WHERE attempt_id = $1 AND status = 'submitted'",
        [attemptId],
      );
      return (res.rowCount ?? 0) > 0;
    });
  }

  async deletePlayerLeaderboardAttempts(
    playerId: string,
    subject: SubjectId | 'all' = 'all',
  ): Promise<number> {
    return this.withTransaction(async (client) => {
      const res =
        subject === 'all'
          ? await client.query(
              "DELETE FROM attempts WHERE player_id = $1 AND status = 'submitted'",
              [playerId],
            )
          : await client.query(
              "DELETE FROM attempts WHERE player_id = $1 AND status = 'submitted' AND subject = $2",
              [playerId, subject],
            );
      return res.rowCount ?? 0;
    });
  }

  async getTotalPlayersAndAttempts(): Promise<{ players: number; submittedAttempts: number }> {
    const [p, a] = await Promise.all([
      this.pool.query<{ c: string }>('SELECT COUNT(*) as c FROM players'),
      this.pool.query<{ c: string }>(
        "SELECT COUNT(*) as c FROM attempts WHERE status = 'submitted'",
      ),
    ]);
    return {
      players: Number(p.rows[0]?.c ?? 0),
      submittedAttempts: Number(a.rows[0]?.c ?? 0),
    };
  }

  // ==================== KNOWLEDGE HUB & VERSIONED CMS ====================
  private async seedKnowledgePayload(payload: KnowledgeSeedPayload): Promise<void> {
    const now = new Date().toISOString();
    await this.withTransaction(async (client) => {
      for (const ch of payload.chapters) {
        await client.query(
          `INSERT INTO knowledge_chapters (
            id, subject, title, description, sort_order, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7)
          ON CONFLICT (id) DO NOTHING`,
          [ch.id, ch.subject, ch.title, ch.description, ch.sortOrder, now, now],
        );
      }

      for (const ls of payload.lessons) {
        const isPub = ls.status === 'published' ? 1 : 0;
        const res = await client.query(
          `INSERT INTO knowledge_lessons (
            id, subject, chapter_id, lesson_key, title, summary, importance, source_note,
            sort_order, status, content_md,
            published_title, published_summary, published_importance, published_source_note, published_content_md,
            published_version, current_version, has_unpublished_changes, is_published, published_at,
            created_at, updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8,
            $9, $10, $11,
            $12, $13, $14, $15, $16,
            $17, 1, 0, $18, $19,
            $20, $21
          )
          ON CONFLICT (id) DO NOTHING`,
          [
            ls.id,
            ls.subject,
            ls.chapterId,
            ls.lessonKey,
            ls.title,
            ls.summary,
            ls.importance,
            ls.sourceNote,
            ls.sortOrder,
            ls.status,
            ls.contentMd,
            isPub ? ls.title : null,
            isPub ? ls.summary : null,
            isPub ? ls.importance : null,
            isPub ? ls.sourceNote : null,
            isPub ? ls.contentMd : null,
            isPub ? 1 : 0,
            isPub,
            isPub ? now : null,
            now,
            now,
          ],
        );
        if ((res.rowCount ?? 0) > 0) {
          await client.query(
            `INSERT INTO knowledge_lesson_versions (
              version_id, lesson_id, version_number, status, title, summary, importance,
              source_note, content_md, change_note, created_at
            ) VALUES ($1, $2, 1, $3, $4, $5, $6, $7, $8, $9, $10)`,
            [
              crypto.randomUUID(),
              ls.id,
              ls.status,
              ls.title,
              ls.summary,
              ls.importance,
              ls.sourceNote,
              ls.contentMd,
              ls.changeNote ?? 'Khởi tạo dữ liệu hệ thống',
              now,
            ],
          );
        }
      }
    });
  }

  private async getPlayerProgressMap(
    playerId?: string | null,
  ): Promise<Map<string, { isCompleted: boolean; isBookmarked: boolean }>> {
    const map = new Map<string, { isCompleted: boolean; isBookmarked: boolean }>();
    if (!playerId) return map;
    const res = await this.pool.query<{
      lesson_id: string;
      is_completed: number;
      is_bookmarked: number;
    }>(
      'SELECT lesson_id, is_completed, is_bookmarked FROM player_lesson_progress WHERE player_id = $1',
      [playerId],
    );
    for (const r of res.rows) {
      map.set(r.lesson_id, {
        isCompleted: Number(r.is_completed) === 1,
        isBookmarked: Number(r.is_bookmarked) === 1,
      });
    }
    return map;
  }

  private mapRowToStudentSummary(
    row: KnowledgeLessonRow,
    progressMap: Map<string, { isCompleted: boolean; isBookmarked: boolean }>,
    qCounts: Record<string, LessonQuestionCounts>,
  ): KnowledgeLessonSummary {
    const prog = progressMap.get(row.id) ?? { isCompleted: false, isBookmarked: false };
    const counts =
      row.lesson_key && qCounts[row.lesson_key]
        ? qCounts[row.lesson_key]
        : { total: 0, mcq: 0, trueFalse: 0, shortAnswer: 0 };
    return {
      id: row.id,
      subject: normalizeSubjectId(row.subject),
      chapterId: row.chapter_id,
      lessonKey: (row.lesson_key as LessonId | null) ?? null,
      title: row.published_title ?? row.title,
      summary: row.published_summary ?? row.summary,
      importance: (row.published_importance ?? row.importance) as KnowledgeImportance,
      sourceNote: row.published_source_note ?? row.source_note,
      sortOrder: Number(row.sort_order),
      publishedVersion: Number(row.published_version),
      publishedAt: row.published_at,
      isCompleted: prog.isCompleted,
      isBookmarked: prog.isBookmarked,
      questionCounts: counts,
    };
  }

  async getKnowledgeHub(
    subject: SubjectId,
    playerId?: string | null,
  ): Promise<KnowledgeHubResponse> {
    const [chRes, lsRes, progressMap, qCounts] = await Promise.all([
      this.pool.query<KnowledgeChapterRow>(
        'SELECT * FROM knowledge_chapters WHERE subject = $1 ORDER BY sort_order ASC, created_at ASC',
        [subject],
      ),
      this.pool.query<KnowledgeLessonRow>(
        `SELECT l.* FROM knowledge_lessons l
         JOIN knowledge_chapters c ON c.id = l.chapter_id
         WHERE l.subject = $1 AND l.is_published = 1 AND l.published_content_md IS NOT NULL
         ORDER BY c.sort_order ASC, l.sort_order ASC, l.created_at ASC`,
        [subject],
      ),
      this.getPlayerProgressMap(playerId),
      this.getLessonQuestionCounts(subject),
    ]);

    const chapters = chRes.rows.map(rowToKnowledgeChapter);
    const lessons = lsRes.rows.map((row) =>
      this.mapRowToStudentSummary(row, progressMap, qCounts),
    );
    const publishedChapterIds = new Set(lessons.map((l) => l.chapterId));
    const visibleChapters = chapters.filter((c) => publishedChapterIds.has(c.id));

    return {
      subject,
      chapters: visibleChapters,
      lessons,
      stats: {
        totalLessons: lessons.length,
        coreCount: lessons.filter((l) => l.importance === 'trong_tam').length,
        completedCount: lessons.filter((l) => l.isCompleted).length,
        bookmarkedCount: lessons.filter((l) => l.isBookmarked).length,
      },
    };
  }

  async getPublishedKnowledgeLesson(
    lessonId: string,
    playerId?: string | null,
  ): Promise<KnowledgeLessonDetail | null> {
    const res = await this.pool.query<KnowledgeLessonRow>(
      `SELECT * FROM knowledge_lessons
       WHERE id = $1 AND is_published = 1 AND published_content_md IS NOT NULL`,
      [lessonId],
    );
    const row = res.rows[0];
    if (!row) return null;

    const subject = normalizeSubjectId(row.subject);
    const [chRes, orderedRes, progressMap, qCounts] = await Promise.all([
      this.pool.query<{ title: string }>('SELECT title FROM knowledge_chapters WHERE id = $1', [
        row.chapter_id,
      ]),
      this.pool.query<{ id: string; title: string }>(
        `SELECT l.id, COALESCE(l.published_title, l.title) as title FROM knowledge_lessons l
         JOIN knowledge_chapters c ON c.id = l.chapter_id
         WHERE l.subject = $1 AND l.is_published = 1 AND l.published_content_md IS NOT NULL
         ORDER BY c.sort_order ASC, l.sort_order ASC, l.created_at ASC`,
        [subject],
      ),
      this.getPlayerProgressMap(playerId),
      this.getLessonQuestionCounts(subject),
    ]);

    const ordered = orderedRes.rows;
    const idx = ordered.findIndex((item) => item.id === row.id);
    const prevLesson = idx > 0 ? ordered[idx - 1] : null;
    const nextLesson = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : null;
    const summary = this.mapRowToStudentSummary(row, progressMap, qCounts);

    return {
      ...summary,
      contentMd: row.published_content_md!,
      chapterTitle: chRes.rows[0]?.title ?? '',
      prevLesson,
      nextLesson,
    };
  }

  async updatePlayerLessonProgress(
    playerId: string,
    lessonId: string,
    patch: { isCompleted?: boolean; isBookmarked?: boolean },
  ): Promise<{ lessonId: string; isCompleted: boolean; isBookmarked: boolean } | null> {
    const exists = await this.pool.query(
      'SELECT id FROM knowledge_lessons WHERE id = $1 AND is_published = 1',
      [lessonId],
    );
    if (!exists.rows[0]) return null;

    const currentRes = await this.pool.query<{ is_completed: number; is_bookmarked: number }>(
      'SELECT is_completed, is_bookmarked FROM player_lesson_progress WHERE player_id = $1 AND lesson_id = $2',
      [playerId, lessonId],
    );
    const current = currentRes.rows[0];
    const nextCompleted =
      patch.isCompleted !== undefined
        ? patch.isCompleted
          ? 1
          : 0
        : Number(current?.is_completed ?? 0);
    const nextBookmarked =
      patch.isBookmarked !== undefined
        ? patch.isBookmarked
          ? 1
          : 0
        : Number(current?.is_bookmarked ?? 0);
    const now = new Date().toISOString();

    await this.pool.query(
      `INSERT INTO player_lesson_progress (player_id, lesson_id, is_completed, is_bookmarked, updated_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (player_id, lesson_id) DO UPDATE SET
         is_completed = EXCLUDED.is_completed,
         is_bookmarked = EXCLUDED.is_bookmarked,
         updated_at = EXCLUDED.updated_at`,
      [playerId, lessonId, nextCompleted, nextBookmarked, now],
    );

    return {
      lessonId,
      isCompleted: nextCompleted === 1,
      isBookmarked: nextBookmarked === 1,
    };
  }

  async getPublishedKnowledgeCounts(): Promise<SubjectCounts> {
    const res = await this.pool.query<{ subject: string; total: string }>(
      `SELECT subject, COUNT(*) as total FROM knowledge_lessons
       WHERE is_published = 1 AND published_content_md IS NOT NULL
       GROUP BY subject`,
    );
    const counts: SubjectCounts = {
      'lich-su-12': 0,
      'dia-ly-12': 0,
      'hoa-hoc-12': 0,
      'sinh-hoc-12': 0,
    };
    for (const r of res.rows) {
      if (
        r.subject === 'lich-su-12' ||
        r.subject === 'dia-ly-12' ||
        r.subject === 'hoa-hoc-12' ||
        r.subject === 'sinh-hoc-12'
      ) {
        counts[r.subject] = Number(r.total);
      }
    }
    return counts;
  }

  // ==================== ADMIN KNOWLEDGE CMS ====================
  private mapRowToAdminLesson(
    row: KnowledgeLessonRow,
    qCountsBySubject: Record<SubjectId, Record<string, LessonQuestionCounts>>,
  ): AdminKnowledgeLesson {
    const subject = normalizeSubjectId(row.subject);
    const qCounts = qCountsBySubject[subject];
    const counts =
      row.lesson_key && qCounts[row.lesson_key]
        ? qCounts[row.lesson_key]
        : { total: 0, mcq: 0, trueFalse: 0, shortAnswer: 0 };
    return {
      id: row.id,
      subject,
      chapterId: row.chapter_id,
      lessonKey: (row.lesson_key as LessonId | null) ?? null,
      title: row.title,
      summary: row.summary,
      importance: row.importance as KnowledgeImportance,
      sourceNote: row.source_note,
      sortOrder: Number(row.sort_order),
      status: row.status as KnowledgeStatus,
      contentMd: row.content_md,
      isPublished: Number(row.is_published) === 1,
      hasUnpublishedChanges: Number(row.has_unpublished_changes) === 1,
      currentVersion: Number(row.current_version),
      publishedVersion: Number(row.published_version),
      publishedTitle: row.published_title,
      publishedAt: row.published_at,
      questionCounts: counts,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  async listAdminKnowledge(subject: SubjectId | 'all' = 'all'): Promise<{
    chapters: KnowledgeChapter[];
    lessons: AdminKnowledgeLesson[];
  }> {
    const [chRes, lsRes, histCounts, geoCounts, chemCounts, bioCounts] = await Promise.all([
      subject === 'all'
        ? this.pool.query<KnowledgeChapterRow>(
            'SELECT * FROM knowledge_chapters ORDER BY subject ASC, sort_order ASC, created_at ASC',
          )
        : this.pool.query<KnowledgeChapterRow>(
            'SELECT * FROM knowledge_chapters WHERE subject = $1 ORDER BY sort_order ASC, created_at ASC',
            [subject],
          ),
      subject === 'all'
        ? this.pool.query<KnowledgeLessonRow>(
            `SELECT l.* FROM knowledge_lessons l
             JOIN knowledge_chapters c ON c.id = l.chapter_id
             ORDER BY l.subject ASC, c.sort_order ASC, l.sort_order ASC, l.created_at ASC`,
          )
        : this.pool.query<KnowledgeLessonRow>(
            `SELECT l.* FROM knowledge_lessons l
             JOIN knowledge_chapters c ON c.id = l.chapter_id
             WHERE l.subject = $1
             ORDER BY c.sort_order ASC, l.sort_order ASC, l.created_at ASC`,
            [subject],
          ),
      this.getLessonQuestionCounts('lich-su-12'),
      this.getLessonQuestionCounts('dia-ly-12'),
      this.getLessonQuestionCounts('hoa-hoc-12'),
      this.getLessonQuestionCounts('sinh-hoc-12'),
    ]);

    const qCountsBySubject: Record<SubjectId, Record<string, LessonQuestionCounts>> = {
      'lich-su-12': histCounts,
      'dia-ly-12': geoCounts,
      'hoa-hoc-12': chemCounts,
      'sinh-hoc-12': bioCounts,
    };

    return {
      chapters: chRes.rows.map(rowToKnowledgeChapter),
      lessons: lsRes.rows.map((r) => this.mapRowToAdminLesson(r, qCountsBySubject)),
    };
  }

  async getAdminKnowledgeLesson(id: string): Promise<AdminKnowledgeLesson | null> {
    const res = await this.pool.query<KnowledgeLessonRow>(
      'SELECT * FROM knowledge_lessons WHERE id = $1',
      [id],
    );
    const row = res.rows[0];
    if (!row) return null;
    const [histCounts, geoCounts, chemCounts, bioCounts] = await Promise.all([
      this.getLessonQuestionCounts('lich-su-12'),
      this.getLessonQuestionCounts('dia-ly-12'),
      this.getLessonQuestionCounts('hoa-hoc-12'),
      this.getLessonQuestionCounts('sinh-hoc-12'),
    ]);
    return this.mapRowToAdminLesson(row, {
      'lich-su-12': histCounts,
      'dia-ly-12': geoCounts,
      'hoa-hoc-12': chemCounts,
      'sinh-hoc-12': bioCounts,
    });
  }

  async createKnowledgeChapter(input: {
    id?: string;
    subject: SubjectId;
    title: string;
    description: string;
    sortOrder?: number;
  }): Promise<KnowledgeChapter> {
    const now = new Date().toISOString();
    const chapterPrefix =
      input.subject === 'dia-ly-12'
        ? 'dl'
        : input.subject === 'hoa-hoc-12'
          ? 'hh'
          : input.subject === 'sinh-hoc-12'
            ? 'sh'
            : 'ls';
    const id =
      input.id?.trim() ||
      `ch-${chapterPrefix}-${crypto.randomUUID().slice(0, 8)}`;
    const maxRes = await this.pool.query<{ m: string }>(
      'SELECT COALESCE(MAX(sort_order), 0) as m FROM knowledge_chapters WHERE subject = $1',
      [input.subject],
    );
    const sortOrder =
      input.sortOrder && input.sortOrder > 0 ? input.sortOrder : Number(maxRes.rows[0]?.m ?? 0) + 10;

    await this.pool.query(
      `INSERT INTO knowledge_chapters (id, subject, title, description, sort_order, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [id, input.subject, input.title, input.description, sortOrder, now, now],
    );

    return {
      id,
      subject: input.subject,
      title: input.title,
      description: input.description,
      sortOrder,
      createdAt: now,
      updatedAt: now,
    };
  }

  async updateKnowledgeChapter(
    id: string,
    input: { title: string; description: string; sortOrder: number },
  ): Promise<KnowledgeChapter | null> {
    const now = new Date().toISOString();
    const res = await this.pool.query<KnowledgeChapterRow>(
      `UPDATE knowledge_chapters
       SET title = $1, description = $2, sort_order = $3, updated_at = $4
       WHERE id = $5
       RETURNING *`,
      [input.title, input.description, input.sortOrder, now, id],
    );
    return res.rows[0] ? rowToKnowledgeChapter(res.rows[0]) : null;
  }

  async deleteKnowledgeChapter(id: string): Promise<{ ok: boolean; error?: string }> {
    const countRes = await this.pool.query<{ c: string }>(
      'SELECT COUNT(*) as c FROM knowledge_lessons WHERE chapter_id = $1',
      [id],
    );
    const count = Number(countRes.rows[0]?.c ?? 0);
    if (count > 0) {
      return {
        ok: false,
        error: `Chương này đang chứa ${count} bài học. Hãy chuyển hoặc xóa các bài học trước khi xóa chương.`,
      };
    }
    const res = await this.pool.query('DELETE FROM knowledge_chapters WHERE id = $1', [id]);
    if ((res.rowCount ?? 0) === 0) {
      return { ok: false, error: 'Không tìm thấy chương/chủ đề cần xóa.' };
    }
    return { ok: true };
  }

  async createKnowledgeLesson(input: {
    id?: string;
    subject: SubjectId;
    chapterId: string;
    lessonKey: LessonId | null;
    title: string;
    summary: string;
    importance: KnowledgeImportance;
    sourceNote: string;
    sortOrder?: number;
    contentMd: string;
    status?: KnowledgeStatus;
    changeNote?: string;
  }): Promise<AdminKnowledgeLesson> {
    const id = await this.withTransaction(async (client) => {
      const chRes = await client.query<{ id: string; subject: string }>(
        'SELECT id, subject FROM knowledge_chapters WHERE id = $1',
        [input.chapterId],
      );
      const ch = chRes.rows[0];
      if (!ch || ch.subject !== input.subject) {
        throw new Error('Chương/chủ đề không tồn tại hoặc không thuộc môn học đã chọn.');
      }

      const now = new Date().toISOString();
      const lessonPrefix =
        input.subject === 'dia-ly-12'
          ? 'dl12'
          : input.subject === 'hoa-hoc-12'
            ? 'hh12'
            : input.subject === 'sinh-hoc-12'
              ? 'sh12'
              : 'ls12';
      const newId =
        input.id?.trim() ||
        `${lessonPrefix}-${crypto.randomUUID().slice(0, 8)}`;
      const maxRes = await client.query<{ m: string }>(
        'SELECT COALESCE(MAX(sort_order), 0) as m FROM knowledge_lessons WHERE chapter_id = $1',
        [input.chapterId],
      );
      const sortOrder =
        input.sortOrder && input.sortOrder > 0 ? input.sortOrder : Number(maxRes.rows[0]?.m ?? 0) + 10;
      const status: KnowledgeStatus = input.status ?? 'draft';
      const isPub = status === 'published' ? 1 : 0;

      await client.query(
        `INSERT INTO knowledge_lessons (
          id, subject, chapter_id, lesson_key, title, summary, importance, source_note,
          sort_order, status, content_md,
          published_title, published_summary, published_importance, published_source_note, published_content_md,
          published_version, current_version, has_unpublished_changes, is_published, published_at,
          created_at, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8,
          $9, $10, $11,
          $12, $13, $14, $15, $16,
          $17, 1, 0, $18, $19,
          $20, $21
        )`,
        [
          newId,
          input.subject,
          input.chapterId,
          input.lessonKey,
          input.title,
          input.summary,
          input.importance,
          input.sourceNote,
          sortOrder,
          status,
          input.contentMd,
          isPub ? input.title : null,
          isPub ? input.summary : null,
          isPub ? input.importance : null,
          isPub ? input.sourceNote : null,
          isPub ? input.contentMd : null,
          isPub ? 1 : 0,
          isPub,
          isPub ? now : null,
          now,
          now,
        ],
      );

      await client.query(
        `INSERT INTO knowledge_lesson_versions (
          version_id, lesson_id, version_number, status, title, summary, importance,
          source_note, content_md, change_note, created_at
        ) VALUES ($1, $2, 1, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          crypto.randomUUID(),
          newId,
          status,
          input.title,
          input.summary,
          input.importance,
          input.sourceNote,
          input.contentMd,
          input.changeNote?.trim() || 'Tạo bài học mới',
          now,
        ],
      );

      return newId;
    });

    return (await this.getAdminKnowledgeLesson(id))!;
  }

  async updateKnowledgeLesson(
    id: string,
    input: {
      chapterId: string;
      lessonKey: LessonId | null;
      title: string;
      summary: string;
      importance: KnowledgeImportance;
      sourceNote: string;
      sortOrder: number;
      contentMd: string;
      changeNote?: string;
    },
  ): Promise<AdminKnowledgeLesson | null> {
    const found = await this.withTransaction(async (client) => {
      const exRes = await client.query<KnowledgeLessonRow>(
        'SELECT * FROM knowledge_lessons WHERE id = $1 FOR UPDATE',
        [id],
      );
      const existing = exRes.rows[0];
      if (!existing) return false;

      const chRes = await client.query<{ id: string; subject: string }>(
        'SELECT id, subject FROM knowledge_chapters WHERE id = $1',
        [input.chapterId],
      );
      const ch = chRes.rows[0];
      if (!ch || ch.subject !== existing.subject) {
        throw new Error('Chương/chủ đề không tồn tại hoặc không thuộc cùng môn học.');
      }

      const now = new Date().toISOString();
      const nextVersion = Number(existing.current_version) + 1;
      const hasUnpublished = Number(existing.is_published) === 1 ? 1 : 0;
      const nextStatus: KnowledgeStatus = 'draft';

      await client.query(
        `UPDATE knowledge_lessons SET
          chapter_id = $1,
          lesson_key = $2,
          title = $3,
          summary = $4,
          importance = $5,
          source_note = $6,
          sort_order = $7,
          status = $8,
          content_md = $9,
          current_version = $10,
          has_unpublished_changes = $11,
          updated_at = $12
         WHERE id = $13`,
        [
          input.chapterId,
          input.lessonKey,
          input.title,
          input.summary,
          input.importance,
          input.sourceNote,
          input.sortOrder,
          nextStatus,
          input.contentMd,
          nextVersion,
          hasUnpublished,
          now,
          id,
        ],
      );

      await client.query(
        `INSERT INTO knowledge_lesson_versions (
          version_id, lesson_id, version_number, status, title, summary, importance,
          source_note, content_md, change_note, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [
          crypto.randomUUID(),
          id,
          nextVersion,
          nextStatus,
          input.title,
          input.summary,
          input.importance,
          input.sourceNote,
          input.contentMd,
          input.changeNote?.trim() ||
            (Number(existing.is_published) === 1
              ? 'Tạo bản nháp chỉnh sửa mới (giữ nguyên bản đang công khai)'
              : 'Cập nhật bản nháp'),
          now,
        ],
      );

      return true;
    });

    if (!found) return null;
    return this.getAdminKnowledgeLesson(id);
  }

  async changeKnowledgeLessonStatus(
    id: string,
    input: { status: KnowledgeStatus; changeNote?: string; unpublish?: boolean },
  ): Promise<AdminKnowledgeLesson | null> {
    const found = await this.withTransaction(async (client) => {
      const exRes = await client.query<KnowledgeLessonRow>(
        'SELECT * FROM knowledge_lessons WHERE id = $1 FOR UPDATE',
        [id],
      );
      const existing = exRes.rows[0];
      if (!existing) return false;

      const now = new Date().toISOString();
      const nextVersion = Number(existing.current_version) + 1;

      if (input.status === 'published') {
        await client.query(
          `UPDATE knowledge_lessons SET
            status = 'published',
            published_title = title,
            published_summary = summary,
            published_importance = importance,
            published_source_note = source_note,
            published_content_md = content_md,
            current_version = $1,
            published_version = $2,
            has_unpublished_changes = 0,
            is_published = 1,
            published_at = $3,
            updated_at = $4
           WHERE id = $5`,
          [nextVersion, nextVersion, now, now, id],
        );
      } else if (input.status === 'reviewed') {
        await client.query(
          `UPDATE knowledge_lessons SET
            status = 'reviewed',
            current_version = $1,
            updated_at = $2
           WHERE id = $3`,
          [nextVersion, now, id],
        );
      } else {
        const nextIsPublished = input.unpublish ? 0 : Number(existing.is_published);
        const nextHasUnpublished = nextIsPublished === 1 ? 1 : 0;
        await client.query(
          `UPDATE knowledge_lessons SET
            status = 'draft',
            is_published = $1,
            has_unpublished_changes = $2,
            current_version = $3,
            updated_at = $4
           WHERE id = $5`,
          [nextIsPublished, nextHasUnpublished, nextVersion, now, id],
        );
      }

      const defaultNote =
        input.status === 'published'
          ? 'Đăng công khai phiên bản mới'
          : input.status === 'reviewed'
            ? 'Đánh dấu đã rà soát (Reviewed)'
            : input.unpublish
              ? 'Gỡ khỏi chế độ công khai về Bản nháp'
              : 'Chuyển trạng thái làm việc sang Bản nháp';

      await client.query(
        `INSERT INTO knowledge_lesson_versions (
          version_id, lesson_id, version_number, status, title, summary, importance,
          source_note, content_md, change_note, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [
          crypto.randomUUID(),
          id,
          nextVersion,
          input.status,
          existing.title,
          existing.summary,
          existing.importance,
          existing.source_note,
          existing.content_md,
          input.changeNote?.trim() || defaultNote,
          now,
        ],
      );

      return true;
    });

    if (!found) return null;
    return this.getAdminKnowledgeLesson(id);
  }

  async getKnowledgeLessonVersions(lessonId: string): Promise<KnowledgeLessonVersion[]> {
    const res = await this.pool.query<KnowledgeVersionRow>(
      `SELECT * FROM knowledge_lesson_versions
       WHERE lesson_id = $1
       ORDER BY version_number DESC, created_at DESC`,
      [lessonId],
    );
    return res.rows.map(rowToKnowledgeVersion);
  }

  async restoreKnowledgeLessonVersion(
    lessonId: string,
    versionId: string,
  ): Promise<AdminKnowledgeLesson | null> {
    const found = await this.withTransaction(async (client) => {
      const exRes = await client.query<KnowledgeLessonRow>(
        'SELECT * FROM knowledge_lessons WHERE id = $1 FOR UPDATE',
        [lessonId],
      );
      const existing = exRes.rows[0];
      if (!existing) return false;

      const verRes = await client.query<KnowledgeVersionRow>(
        'SELECT * FROM knowledge_lesson_versions WHERE version_id = $1 AND lesson_id = $2',
        [versionId, lessonId],
      );
      const target = verRes.rows[0];
      if (!target) return false;

      const now = new Date().toISOString();
      const nextVersion = Number(existing.current_version) + 1;
      const hasUnpublished = Number(existing.is_published) === 1 ? 1 : 0;

      await client.query(
        `UPDATE knowledge_lessons SET
          title = $1,
          summary = $2,
          importance = $3,
          source_note = $4,
          content_md = $5,
          status = 'draft',
          current_version = $6,
          has_unpublished_changes = $7,
          updated_at = $8
         WHERE id = $9`,
        [
          target.title,
          target.summary,
          target.importance,
          target.source_note,
          target.content_md,
          nextVersion,
          hasUnpublished,
          now,
          lessonId,
        ],
      );

      await client.query(
        `INSERT INTO knowledge_lesson_versions (
          version_id, lesson_id, version_number, status, title, summary, importance,
          source_note, content_md, change_note, created_at
        ) VALUES ($1, $2, $3, 'draft', $4, $5, $6, $7, $8, $9, $10)`,
        [
          crypto.randomUUID(),
          lessonId,
          nextVersion,
          target.title,
          target.summary,
          target.importance,
          target.source_note,
          target.content_md,
          `Khôi phục nội dung từ phiên bản v${target.version_number} vào bản nháp`,
          now,
        ],
      );

      return true;
    });

    if (!found) return null;
    return this.getAdminKnowledgeLesson(lessonId);
  }

  async reorderKnowledgeLessons(
    items: Array<{ id: string; sortOrder: number; chapterId?: string }>,
  ): Promise<void> {
    const now = new Date().toISOString();
    await this.withTransaction(async (client) => {
      for (const item of items) {
        if (item.chapterId) {
          await client.query(
            'UPDATE knowledge_lessons SET sort_order = $1, chapter_id = $2, updated_at = $3 WHERE id = $4',
            [item.sortOrder, item.chapterId, now, item.id],
          );
        } else {
          await client.query(
            'UPDATE knowledge_lessons SET sort_order = $1, updated_at = $2 WHERE id = $3',
            [item.sortOrder, now, item.id],
          );
        }
      }
    });
  }

  async deleteKnowledgeLesson(id: string): Promise<boolean> {
    return this.withTransaction(async (client) => {
      const res = await client.query('DELETE FROM knowledge_lessons WHERE id = $1', [id]);
      return (res.rowCount ?? 0) > 0;
    });
  }

  // ==================== STUDENT FEEDBACK ====================
  async countRecentFeedbackByPlayer(playerId: string, sinceIso: string): Promise<number> {
    const res = await this.pool.query<{ total: string }>(
      `SELECT COUNT(*) AS total
       FROM student_feedback
       WHERE player_id = $1 AND created_at >= $2::timestamptz`,
      [playerId, sinceIso],
    );
    return Number(res.rows[0]?.total ?? 0);
  }

  async createFeedback(input: {
    playerId: string;
    senderName: string;
    category: FeedbackCategory;
    subject: FeedbackSubject;
    title: string;
    content: string;
    driveUrl: string | null;
  }): Promise<FeedbackItem> {
    const id = crypto.randomUUID();
    const res = await this.pool.query<FeedbackRow>(
      `INSERT INTO student_feedback (
        id, player_id, sender_name, category, subject, title, content, drive_url, status, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'new', NOW(), NOW())
      RETURNING *`,
      [
        id,
        input.playerId,
        input.senderName,
        input.category,
        input.subject,
        input.title,
        input.content,
        input.driveUrl,
      ],
    );
    return rowToFeedback(res.rows[0]);
  }

  async getFeedbackStats(): Promise<AdminFeedbackStats> {
    const res = await this.pool.query<{
      total: string;
      new_count: string;
      reviewing_count: string;
      accepted_count: string;
      resolved_count: string;
      rejected_count: string;
    }>(
      `SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'new') AS new_count,
        COUNT(*) FILTER (WHERE status = 'reviewing') AS reviewing_count,
        COUNT(*) FILTER (WHERE status = 'accepted') AS accepted_count,
        COUNT(*) FILTER (WHERE status = 'resolved') AS resolved_count,
        COUNT(*) FILTER (WHERE status = 'rejected') AS rejected_count
       FROM student_feedback`,
    );
    const row = res.rows[0];
    return {
      total: Number(row?.total ?? 0),
      newCount: Number(row?.new_count ?? 0),
      reviewingCount: Number(row?.reviewing_count ?? 0),
      acceptedCount: Number(row?.accepted_count ?? 0),
      resolvedCount: Number(row?.resolved_count ?? 0),
      rejectedCount: Number(row?.rejected_count ?? 0),
    };
  }

  async listAdminFeedback(
    filter: {
      subject?: FeedbackSubject | 'all';
      category?: FeedbackCategory | 'all';
      status?: FeedbackStatus | 'all';
      search?: string;
      limit?: number;
    } = {},
  ): Promise<AdminFeedbackListResponse> {
    const clauses: string[] = [];
    const params: unknown[] = [];

    if (filter.subject && filter.subject !== 'all') {
      params.push(filter.subject);
      clauses.push(`subject = $${params.length}`);
    }
    if (filter.category && filter.category !== 'all') {
      params.push(filter.category);
      clauses.push(`category = $${params.length}`);
    }
    if (filter.status && filter.status !== 'all') {
      params.push(filter.status);
      clauses.push(`status = $${params.length}`);
    }
    if (filter.search && filter.search.trim()) {
      const pattern = `%${escapeSqlLikePattern(filter.search.trim())}%`;
      params.push(pattern);
      const p = `$${params.length}`;
      clauses.push(`(sender_name ILIKE ${p} ESCAPE '\\' OR title ILIKE ${p} ESCAPE '\\')`);
    }

    const limit = Math.min(Math.max(filter.limit ?? 300, 1), 1000);
    params.push(limit);
    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';

    const [rowsRes, stats] = await Promise.all([
      this.pool.query<FeedbackRow>(
        `SELECT id, player_id, sender_name, category, subject, title, content, drive_url, status, created_at, updated_at
         FROM student_feedback
         ${whereSql}
         ORDER BY created_at DESC
         LIMIT $${params.length}`,
        params,
      ),
      this.getFeedbackStats(),
    ]);

    return {
      items: rowsRes.rows.map(rowToFeedback),
      stats,
    };
  }

  async getFeedbackById(id: string): Promise<FeedbackItem | null> {
    const res = await this.pool.query<FeedbackRow>(
      `SELECT id, player_id, sender_name, category, subject, title, content, drive_url, status, created_at, updated_at
       FROM student_feedback
       WHERE id = $1`,
      [id],
    );
    return res.rows[0] ? rowToFeedback(res.rows[0]) : null;
  }

  async updateFeedbackStatus(id: string, status: FeedbackStatus): Promise<FeedbackItem | null> {
    const res = await this.pool.query<FeedbackRow>(
      `UPDATE student_feedback
       SET status = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, player_id, sender_name, category, subject, title, content, drive_url, status, created_at, updated_at`,
      [status, id],
    );
    return res.rows[0] ? rowToFeedback(res.rows[0]) : null;
  }

  async deleteFeedback(id: string): Promise<boolean> {
    const res = await this.pool.query('DELETE FROM student_feedback WHERE id = $1', [id]);
    return (res.rowCount ?? 0) > 0;
  }

  // ==================== NOTIFICATIONS & SUBJECT ACTIVITY ====================
  async recordPlayerSubjectActivity(playerId: string, subject: SubjectId): Promise<void> {
    const cacheKey = `${playerId}:${subject}`;
    if (this.subjectActivityCache.has(cacheKey)) {
      return;
    }
    if (this.subjectActivityCache.size >= 5000) {
      this.subjectActivityCache.clear();
    }
    await this.pool.query(
      `INSERT INTO player_subject_activity (player_id, subject, last_active_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (player_id, subject) DO NOTHING`,
      [playerId, subject],
    );
    this.subjectActivityCache.add(cacheKey);
  }

  async getPlayerEligibleNotificationTargets(playerId: string): Promise<NotificationTarget[]> {
    const res = await this.pool.query<{ subject: string }>(
      `SELECT subject FROM player_subject_activity WHERE player_id = $1
       UNION
       SELECT subject FROM attempts WHERE player_id = $1
       UNION
       SELECT kl.subject
       FROM player_lesson_progress plp
       JOIN knowledge_lessons kl ON kl.id = plp.lesson_id
       WHERE plp.player_id = $1
       UNION
       SELECT ce.subject
       FROM player_essay_progress pep
       JOIN chemistry_essays ce ON ce.id = pep.essay_id
       WHERE pep.player_id = $1
       UNION
       SELECT subject
       FROM student_feedback
       WHERE player_id = $1 AND subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12')`,
      [playerId],
    );
    const targets: NotificationTarget[] = ['all'];
    for (const row of res.rows) {
      if (
        row.subject === 'lich-su-12' ||
        row.subject === 'dia-ly-12' ||
        row.subject === 'hoa-hoc-12' ||
        row.subject === 'sinh-hoc-12'
      ) {
        if (!targets.includes(row.subject)) {
          targets.push(row.subject);
        }
      }
    }
    return targets;
  }

  async getStudentUnreadNotificationCount(playerId: string): Promise<number> {
    const eligibleTargets = await this.getPlayerEligibleNotificationTargets(playerId);
    const res = await this.pool.query<{ total: string }>(
      `SELECT COUNT(*) AS total
       FROM notifications n
       WHERE n.status = 'published'
         AND n.target = ANY($1::text[])
         AND NOT EXISTS (
           SELECT 1 FROM notification_reads r
           WHERE r.notification_id = n.id AND r.player_id = $2
         )`,
      [eligibleTargets, playerId],
    );
    return Number(res.rows[0]?.total ?? 0);
  }

  async listStudentNotifications(
    playerId: string,
    limit = 50,
  ): Promise<StudentNotificationsResponse> {
    const eligibleTargets = await this.getPlayerEligibleNotificationTargets(playerId);
    const clampedLimit = Math.min(Math.max(limit, 1), 100);
    const [rowsRes, unreadRes] = await Promise.all([
      this.pool.query<StudentNotificationRow>(
        `SELECT n.id, n.title, n.content, n.priority, n.target, n.status, n.is_pinned,
                n.created_at, n.updated_at, n.published_at, r.read_at
         FROM notifications n
         LEFT JOIN notification_reads r
           ON r.notification_id = n.id AND r.player_id = $2
         WHERE n.status = 'published'
           AND n.target = ANY($1::text[])
         ORDER BY n.is_pinned DESC, COALESCE(n.published_at, n.created_at) DESC, n.created_at DESC
         LIMIT $3`,
        [eligibleTargets, playerId, clampedLimit],
      ),
      this.pool.query<{ total: string }>(
        `SELECT COUNT(*) AS total
         FROM notifications n
         WHERE n.status = 'published'
           AND n.target = ANY($1::text[])
           AND NOT EXISTS (
             SELECT 1 FROM notification_reads r
             WHERE r.notification_id = n.id AND r.player_id = $2
           )`,
        [eligibleTargets, playerId],
      ),
    ]);
    return {
      items: rowsRes.rows.map(rowToStudentNotification),
      unreadCount: Number(unreadRes.rows[0]?.total ?? 0),
    };
  }

  async getStudentNotificationDetail(
    playerId: string,
    notificationId: string,
  ): Promise<StudentNotificationItem | null> {
    const eligibleTargets = await this.getPlayerEligibleNotificationTargets(playerId);
    const res = await this.pool.query<StudentNotificationRow>(
      `SELECT n.id, n.title, n.content, n.priority, n.target, n.status, n.is_pinned,
              n.created_at, n.updated_at, n.published_at, r.read_at
       FROM notifications n
       LEFT JOIN notification_reads r
         ON r.notification_id = n.id AND r.player_id = $2
       WHERE n.id = $1
         AND n.status = 'published'
         AND n.target = ANY($3::text[])`,
      [notificationId, playerId, eligibleTargets],
    );
    return res.rows[0] ? rowToStudentNotification(res.rows[0]) : null;
  }

  async markNotificationRead(
    playerId: string,
    notificationId: string,
  ): Promise<{ ok: true; readAt: string; unreadCount: number } | { ok: false }> {
    const eligibleTargets = await this.getPlayerEligibleNotificationTargets(playerId);
    const check = await this.pool.query<{ id: string }>(
      `SELECT id FROM notifications
       WHERE id = $1 AND status = 'published' AND target = ANY($2::text[])`,
      [notificationId, eligibleTargets],
    );
    if (check.rows.length === 0) {
      return { ok: false };
    }
    await this.pool.query(
      `INSERT INTO notification_reads (id, notification_id, player_id, read_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (notification_id, player_id) DO NOTHING`,
      [crypto.randomUUID(), notificationId, playerId],
    );
    const [readRowRes, unreadCount] = await Promise.all([
      this.pool.query<{ read_at: Date | string }>(
        'SELECT read_at FROM notification_reads WHERE notification_id = $1 AND player_id = $2',
        [notificationId, playerId],
      ),
      this.getStudentUnreadNotificationCount(playerId),
    ]);
    const readAt = readRowRes.rows[0]?.read_at
      ? toIsoStringSafe(readRowRes.rows[0].read_at)
      : new Date().toISOString();
    return { ok: true, readAt, unreadCount };
  }

  async markAllNotificationsRead(
    playerId: string,
  ): Promise<{ markedCount: number; unreadCount: number }> {
    const eligibleTargets = await this.getPlayerEligibleNotificationTargets(playerId);
    const unreadIdsRes = await this.pool.query<{ id: string }>(
      `SELECT n.id
       FROM notifications n
       WHERE n.status = 'published'
         AND n.target = ANY($1::text[])
         AND NOT EXISTS (
           SELECT 1 FROM notification_reads r
           WHERE r.notification_id = n.id AND r.player_id = $2
         )`,
      [eligibleTargets, playerId],
    );

    let markedCount = 0;
    if (unreadIdsRes.rows.length > 0) {
      markedCount = await this.withTransaction(async (client) => {
        let count = 0;
        for (const row of unreadIdsRes.rows) {
          const ins = await client.query(
            `INSERT INTO notification_reads (id, notification_id, player_id, read_at)
             VALUES ($1, $2, $3, NOW())
             ON CONFLICT (notification_id, player_id) DO NOTHING`,
            [crypto.randomUUID(), row.id, playerId],
          );
          count += ins.rowCount ?? 0;
        }
        return count;
      });
    }

    const unreadCount = await this.getStudentUnreadNotificationCount(playerId);
    return { markedCount, unreadCount };
  }

  async getAdminNotificationStats(): Promise<AdminNotificationStats> {
    const [notifRes, readsRes] = await Promise.all([
      this.pool.query<{
        total: string;
        published_count: string;
        draft_count: string;
        pinned_count: string;
      }>(
        `SELECT
          COUNT(*) AS total,
          COUNT(*) FILTER (WHERE status = 'published') AS published_count,
          COUNT(*) FILTER (WHERE status = 'draft') AS draft_count,
          COUNT(*) FILTER (WHERE is_pinned = TRUE) AS pinned_count
         FROM notifications`,
      ),
      this.pool.query<{ total_reads: string }>('SELECT COUNT(*) AS total_reads FROM notification_reads'),
    ]);
    const row = notifRes.rows[0];
    return {
      total: Number(row?.total ?? 0),
      publishedCount: Number(row?.published_count ?? 0),
      draftCount: Number(row?.draft_count ?? 0),
      pinnedCount: Number(row?.pinned_count ?? 0),
      totalReads: Number(readsRes.rows[0]?.total_reads ?? 0),
    };
  }

  async listAdminNotifications(
    filter: {
      search?: string;
      priority?: NotificationPriority | 'all';
      status?: NotificationStatus | 'all';
      target?: NotificationTarget | 'all';
      limit?: number;
    } = {},
  ): Promise<AdminNotificationsListResponse> {
    const clauses: string[] = [];
    const params: unknown[] = [];

    if (filter.priority && filter.priority !== 'all') {
      params.push(filter.priority);
      clauses.push(`n.priority = $${params.length}`);
    }
    if (filter.status && filter.status !== 'all') {
      params.push(filter.status);
      clauses.push(`n.status = $${params.length}`);
    }
    if (filter.target && filter.target !== 'all') {
      params.push(filter.target);
      clauses.push(`n.target = $${params.length}`);
    }
    if (filter.search && filter.search.trim()) {
      const pattern = `%${escapeSqlLikePattern(filter.search.trim())}%`;
      params.push(pattern);
      clauses.push(`n.title ILIKE $${params.length} ESCAPE '\\'`);
    }

    const limit = Math.min(Math.max(filter.limit ?? 200, 1), 500);
    params.push(limit);
    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';

    const [rowsRes, stats] = await Promise.all([
      this.pool.query<AdminNotificationRow>(
        `SELECT n.id, n.title, n.content, n.priority, n.target, n.status, n.is_pinned,
                n.created_at, n.updated_at, n.published_at,
                COUNT(r.id) AS read_count
         FROM notifications n
         LEFT JOIN notification_reads r ON r.notification_id = n.id
         ${whereSql}
         GROUP BY n.id
         ORDER BY n.is_pinned DESC, n.created_at DESC
         LIMIT $${params.length}`,
        params,
      ),
      this.getAdminNotificationStats(),
    ]);

    return {
      items: rowsRes.rows.map(rowToAdminNotification),
      stats,
    };
  }

  async getAdminNotificationById(id: string): Promise<AdminNotificationItem | null> {
    const res = await this.pool.query<AdminNotificationRow>(
      `SELECT n.id, n.title, n.content, n.priority, n.target, n.status, n.is_pinned,
              n.created_at, n.updated_at, n.published_at,
              COUNT(r.id) AS read_count
       FROM notifications n
       LEFT JOIN notification_reads r ON r.notification_id = n.id
       WHERE n.id = $1
       GROUP BY n.id`,
      [id],
    );
    return res.rows[0] ? rowToAdminNotification(res.rows[0]) : null;
  }

  async createNotification(input: {
    title: string;
    content: string;
    priority: NotificationPriority;
    target: NotificationTarget;
    status: NotificationStatus;
    isPinned: boolean;
  }): Promise<AdminNotificationItem> {
    const id = crypto.randomUUID();
    const res = await this.pool.query<NotificationRow>(
      `INSERT INTO notifications (
        id, title, content, priority, target, status, is_pinned, created_at, updated_at, published_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, NOW(), NOW(),
        CASE WHEN $6 = 'published' THEN NOW() ELSE NULL END
      )
      RETURNING *`,
      [id, input.title, input.content, input.priority, input.target, input.status, input.isPinned],
    );
    return rowToAdminNotification({ ...res.rows[0], read_count: 0 });
  }

  async updateNotification(
    id: string,
    input: {
      title: string;
      content: string;
      priority: NotificationPriority;
      target: NotificationTarget;
      status: NotificationStatus;
      isPinned: boolean;
    },
  ): Promise<AdminNotificationItem | null> {
    // Deliberately preserves existing notification_reads so users who already read stay read.
    const res = await this.pool.query<{ id: string }>(
      `UPDATE notifications
       SET title = $1,
           content = $2,
           priority = $3,
           target = $4,
           status = $5,
           is_pinned = $6,
           updated_at = NOW(),
           published_at = CASE
             WHEN $5 = 'published' THEN COALESCE(published_at, NOW())
             ELSE NULL
           END
       WHERE id = $7
       RETURNING id`,
      [
        input.title,
        input.content,
        input.priority,
        input.target,
        input.status,
        input.isPinned,
        id,
      ],
    );
    if (res.rows.length === 0) return null;
    return this.getAdminNotificationById(id);
  }

  async setNotificationPinned(
    id: string,
    isPinned: boolean,
  ): Promise<AdminNotificationItem | null> {
    const res = await this.pool.query<{ id: string }>(
      'UPDATE notifications SET is_pinned = $1, updated_at = NOW() WHERE id = $2 RETURNING id',
      [isPinned, id],
    );
    if (res.rows.length === 0) return null;
    return this.getAdminNotificationById(id);
  }

  async deleteNotification(id: string): Promise<boolean> {
    const res = await this.pool.query('DELETE FROM notifications WHERE id = $1', [id]);
    return (res.rowCount ?? 0) > 0;
  }

  // ==================== STEP-BY-STEP ESSAYS (CHEMISTRY 12) ====================
  private rowToAdminEssay(row: ChemistryEssayRow): AdminChemistryEssay {
    return {
      id: row.id,
      subject: normalizeSubjectId(row.subject),
      lesson: row.lesson as LessonId,
      examRef: row.exam_ref,
      title: row.title,
      problemMd: row.problem_md,
      media: row.media_json ? (JSON.parse(row.media_json) as QuestionMediaItem[]) : [],
      steps: JSON.parse(row.steps_json) as EssayStep[],
      fullSolutionMd: row.full_solution_md,
      difficulty: row.difficulty as DifficultyLevel,
      sortOrder: Number(row.sort_order),
      status: row.status as EssayStatus,
      createdAt: toIsoStringSafe(row.created_at),
      updatedAt: toIsoStringSafe(row.updated_at),
    };
  }

  async getEssayCounts(): Promise<SubjectCounts> {
    const res = await this.pool.query<{ subject: string; total: string }>(
      `SELECT subject, COUNT(*) as total FROM chemistry_essays
       WHERE status = 'published'
       GROUP BY subject`,
    );
    const counts: SubjectCounts = {
      'lich-su-12': 0,
      'dia-ly-12': 0,
      'hoa-hoc-12': 0,
      'sinh-hoc-12': 0,
    };
    for (const r of res.rows) {
      if (
        r.subject === 'lich-su-12' ||
        r.subject === 'dia-ly-12' ||
        r.subject === 'hoa-hoc-12' ||
        r.subject === 'sinh-hoc-12'
      ) {
        counts[r.subject] = Number(r.total);
      }
    }
    return counts;
  }

  async listStudentEssays(
    playerId: string | null,
    filter: { subject?: SubjectId; lesson?: LessonId | 'all' } = {},
  ): Promise<ChemistryEssaySummary[]> {
    const subject: SubjectId = filter.subject === 'sinh-hoc-12' ? 'sinh-hoc-12' : 'hoa-hoc-12';
    const clauses = ["status = 'published'", 'subject = $1'];
    const params: string[] = [subject];
    if (filter.lesson && filter.lesson !== 'all') {
      params.push(filter.lesson);
      clauses.push(`lesson = $${params.length}`);
    }
    const [essayRes, progRes] = await Promise.all([
      this.pool.query<ChemistryEssayRow>(
        `SELECT * FROM chemistry_essays
         WHERE ${clauses.join(' AND ')}
         ORDER BY sort_order ASC, id ASC`,
        params,
      ),
      playerId
        ? this.pool.query<PlayerEssayProgressRow>(
            `SELECT p.* FROM player_essay_progress p
             JOIN chemistry_essays e ON e.id = p.essay_id
             WHERE p.player_id = $1 AND e.subject = $2`,
            [playerId, subject],
          )
        : Promise.resolve({ rows: [] as PlayerEssayProgressRow[] }),
    ]);

    const progMap = new Map<string, PlayerEssayProgressRow>();
    for (const p of progRes.rows) progMap.set(p.essay_id, p);

    return essayRes.rows.map((row) => {
      const steps = JSON.parse(row.steps_json) as EssayStep[];
      const prog = progMap.get(row.id);
      return {
        id: row.id,
        subject: normalizeSubjectId(row.subject),
        lesson: row.lesson as LessonId,
        examRef: row.exam_ref,
        title: row.title,
        difficulty: row.difficulty as DifficultyLevel,
        sortOrder: Number(row.sort_order),
        totalSteps: steps.length,
        completedSteps: prog ? Number(prog.completed_steps) : 0,
        isCompleted: prog ? Number(prog.is_completed) === 1 : false,
        revealedSolution: prog ? Number(prog.revealed_solution) === 1 : false,
      };
    });
  }

  async getStudentEssayDetail(
    essayId: string,
    playerId: string | null,
  ): Promise<ChemistryEssayDetail | null> {
    const res = await this.pool.query<ChemistryEssayRow>(
      "SELECT * FROM chemistry_essays WHERE id = $1 AND subject IN ('hoa-hoc-12', 'sinh-hoc-12') AND status = 'published'",
      [essayId],
    );
    const row = res.rows[0];
    if (!row) return null;

    const essay = this.rowToAdminEssay(row);
    const [progRes, orderedRes] = await Promise.all([
      playerId
        ? this.pool.query<PlayerEssayProgressRow>(
            'SELECT * FROM player_essay_progress WHERE player_id = $1 AND essay_id = $2',
            [playerId, essayId],
          )
        : Promise.resolve({ rows: [] as PlayerEssayProgressRow[] }),
      this.pool.query<{ id: string; title: string }>(
        `SELECT id, title FROM chemistry_essays
         WHERE subject = $1 AND status = 'published'
         ORDER BY sort_order ASC, id ASC`,
        [essay.subject],
      ),
    ]);

    const prog = progRes.rows[0];
    const ordered = orderedRes.rows;
    const idx = ordered.findIndex((item) => item.id === essay.id);
    const prevEssay = idx > 0 ? ordered[idx - 1] : null;
    const nextEssay = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : null;

    const revealedSolution = prog ? Number(prog.revealed_solution) === 1 : false;
    const stepAnswers = prog
      ? (JSON.parse(prog.step_answers_json) as Record<string, EssayStepAnswer>)
      : {};
    const stepResults = prog
      ? (JSON.parse(prog.step_results_json) as Record<string, EssayStepCheckResult>)
      : {};

    return {
      id: essay.id,
      subject: essay.subject,
      lesson: essay.lesson,
      examRef: essay.examRef,
      title: essay.title,
      difficulty: essay.difficulty,
      sortOrder: essay.sortOrder,
      totalSteps: essay.steps.length,
      completedSteps: prog ? Number(prog.completed_steps) : 0,
      isCompleted: prog ? Number(prog.is_completed) === 1 : false,
      revealedSolution,
      problemMd: essay.problemMd,
      media: essay.media,
      steps: essay.steps.map(toClientEssayStep),
      stepAnswers,
      stepResults,
      fullSolutionMd: revealedSolution ? essay.fullSolutionMd : null,
      prevEssay,
      nextEssay,
    };
  }

  async checkEssayStep(
    essayId: string,
    playerId: string,
    stepId: string,
    rawAnswer: unknown,
  ): Promise<
    | {
        status: 'ok';
        result: EssayStepCheckResult;
        completedSteps: number;
        totalSteps: number;
        isCompleted: boolean;
      }
    | { status: 'not_found' | 'step_not_found' | 'invalid_answer' }
  > {
    const res = await this.pool.query<ChemistryEssayRow>(
      "SELECT * FROM chemistry_essays WHERE id = $1 AND subject IN ('hoa-hoc-12', 'sinh-hoc-12') AND status = 'published'",
      [essayId],
    );
    const row = res.rows[0];
    if (!row) return { status: 'not_found' };

    const essay = this.rowToAdminEssay(row);
    const step = essay.steps.find((s) => s.id === stepId);
    if (!step) return { status: 'step_not_found' };

    const result = sanitizeAndGradeEssayStep(step, rawAnswer);
    if (!result) return { status: 'invalid_answer' };

    const existingRes = await this.pool.query<PlayerEssayProgressRow>(
      'SELECT * FROM player_essay_progress WHERE player_id = $1 AND essay_id = $2',
      [playerId, essayId],
    );
    const existing = existingRes.rows[0];

    const stepAnswers: Record<string, EssayStepAnswer> = existing
      ? JSON.parse(existing.step_answers_json)
      : {};
    const stepResults: Record<string, EssayStepCheckResult> = existing
      ? JSON.parse(existing.step_results_json)
      : {};
    const revealedSolution =
      step.type === 'self_check' ? 1 : existing ? Number(existing.revealed_solution) : 0;

    stepAnswers[stepId] = result.userAnswer;
    stepResults[stepId] = result;

    const totalSteps = essay.steps.length;
    const completedSteps = essay.steps.filter((s) => stepResults[s.id]?.isCorrect).length;
    const isCompleted = completedSteps >= totalSteps && totalSteps > 0;

    await this.pool.query(
      `INSERT INTO player_essay_progress (
        player_id, essay_id, step_answers_json, step_results_json,
        completed_steps, total_steps, is_completed, revealed_solution, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
      ON CONFLICT (player_id, essay_id) DO UPDATE SET
        step_answers_json = EXCLUDED.step_answers_json,
        step_results_json = EXCLUDED.step_results_json,
        completed_steps = EXCLUDED.completed_steps,
        total_steps = EXCLUDED.total_steps,
        is_completed = EXCLUDED.is_completed,
        revealed_solution = EXCLUDED.revealed_solution,
        updated_at = NOW()`,
      [
        playerId,
        essayId,
        JSON.stringify(stepAnswers),
        JSON.stringify(stepResults),
        completedSteps,
        totalSteps,
        isCompleted ? 1 : 0,
        revealedSolution,
      ],
    );

    return {
      status: 'ok',
      result,
      completedSteps,
      totalSteps,
      isCompleted,
    };
  }

  async revealEssaySolution(
    essayId: string,
    playerId: string,
  ): Promise<{
    fullSolutionMd: string;
    stepSolutions: Record<string, { displayAnswer: string; explanationMd: string }>;
  } | null> {
    const res = await this.pool.query<ChemistryEssayRow>(
      "SELECT * FROM chemistry_essays WHERE id = $1 AND subject IN ('hoa-hoc-12', 'sinh-hoc-12') AND status = 'published'",
      [essayId],
    );
    const row = res.rows[0];
    if (!row) return null;

    const essay = this.rowToAdminEssay(row);
    const existingRes = await this.pool.query<PlayerEssayProgressRow>(
      'SELECT * FROM player_essay_progress WHERE player_id = $1 AND essay_id = $2',
      [playerId, essayId],
    );
    const existing = existingRes.rows[0];

    await this.pool.query(
      `INSERT INTO player_essay_progress (
        player_id, essay_id, step_answers_json, step_results_json,
        completed_steps, total_steps, is_completed, revealed_solution, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, 1, NOW())
      ON CONFLICT (player_id, essay_id) DO UPDATE SET
        revealed_solution = 1,
        updated_at = NOW()`,
      [
        playerId,
        essayId,
        existing?.step_answers_json ?? '{}',
        existing?.step_results_json ?? '{}',
        Number(existing?.completed_steps ?? 0),
        essay.steps.length,
        Number(existing?.is_completed ?? 0),
      ],
    );

    const stepSolutions: Record<string, { displayAnswer: string; explanationMd: string }> = {};
    for (const s of essay.steps) {
      stepSolutions[s.id] = { displayAnswer: s.displayAnswer, explanationMd: s.explanationMd };
    }
    return { fullSolutionMd: essay.fullSolutionMd, stepSolutions };
  }

  async resetEssayProgress(essayId: string, playerId: string): Promise<boolean> {
    const res = await this.pool.query(
      `DELETE FROM player_essay_progress
       WHERE player_id = $1
         AND essay_id = $2
         AND essay_id IN (SELECT id FROM chemistry_essays WHERE subject IN ('hoa-hoc-12', 'sinh-hoc-12'))`,
      [playerId, essayId],
    );
    return (res.rowCount ?? 0) > 0;
  }

  async listAdminEssays(
    filter: {
      subject?: SubjectId | 'all';
      lesson?: LessonId | 'all';
      status?: EssayStatus | 'all';
      search?: string;
    } = {},
  ): Promise<AdminChemistryEssay[]> {
    const clauses: string[] = [];
    const params: string[] = [];
    if (filter.subject === 'all') {
      clauses.push("subject IN ('hoa-hoc-12', 'sinh-hoc-12')");
    } else if (filter.subject === 'sinh-hoc-12') {
      clauses.push("subject = 'sinh-hoc-12'");
    } else {
      clauses.push("subject = 'hoa-hoc-12'");
    }
    if (filter.lesson && filter.lesson !== 'all') {
      params.push(filter.lesson);
      clauses.push(`lesson = $${params.length}`);
    }
    if (filter.status && filter.status !== 'all') {
      params.push(filter.status);
      clauses.push(`status = $${params.length}`);
    }
    if (filter.search && filter.search.trim().length > 0) {
      params.push(`%${escapeSqlLikePattern(filter.search.trim().toLowerCase())}%`);
      const p = `$${params.length}`;
      clauses.push(
        `(LOWER(id) LIKE ${p} ESCAPE '\\' OR LOWER(title) LIKE ${p} ESCAPE '\\' OR LOWER(exam_ref) LIKE ${p} ESCAPE '\\' OR LOWER(problem_md) LIKE ${p} ESCAPE '\\')`,
      );
    }
    const res = await this.pool.query<ChemistryEssayRow>(
      `SELECT * FROM chemistry_essays
       WHERE ${clauses.join(' AND ')}
       ORDER BY sort_order ASC, id ASC`,
      params,
    );
    return res.rows.map((r) => this.rowToAdminEssay(r));
  }

  async getAdminEssayById(id: string): Promise<AdminChemistryEssay | null> {
    const res = await this.pool.query<ChemistryEssayRow>(
      "SELECT * FROM chemistry_essays WHERE id = $1 AND subject IN ('hoa-hoc-12', 'sinh-hoc-12')",
      [id],
    );
    return res.rows[0] ? this.rowToAdminEssay(res.rows[0]) : null;
  }

  private async upsertAdminEssayWithClient(
    client: PoolClient,
    essay: AdminChemistryEssay,
  ): Promise<void> {
    if (essay.subject !== 'hoa-hoc-12' && essay.subject !== 'sinh-hoc-12') {
      throw new Error(
        `upsertAdminEssay only allows hoa-hoc-12 or sinh-hoc-12, received ${essay.subject}`,
      );
    }
    await client.query(
      `INSERT INTO chemistry_essays (
        id, subject, lesson, exam_ref, title, problem_md, media_json, steps_json,
        full_solution_md, difficulty, sort_order, status, created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10, $11, $12, $13::timestamptz, $14::timestamptz
      )
      ON CONFLICT (id) DO UPDATE SET
        lesson = EXCLUDED.lesson,
        exam_ref = EXCLUDED.exam_ref,
        title = EXCLUDED.title,
        problem_md = EXCLUDED.problem_md,
        media_json = EXCLUDED.media_json,
        steps_json = EXCLUDED.steps_json,
        full_solution_md = EXCLUDED.full_solution_md,
        difficulty = EXCLUDED.difficulty,
        sort_order = EXCLUDED.sort_order,
        status = EXCLUDED.status,
        updated_at = EXCLUDED.updated_at
      WHERE chemistry_essays.subject = EXCLUDED.subject`,
      [
        essay.id,
        essay.subject,
        essay.lesson,
        essay.examRef,
        essay.title,
        essay.problemMd,
        JSON.stringify(essay.media ?? []),
        JSON.stringify(essay.steps),
        essay.fullSolutionMd,
        essay.difficulty,
        essay.sortOrder,
        essay.status,
        essay.createdAt,
        essay.updatedAt,
      ],
    );
  }

  async upsertAdminEssay(essay: AdminChemistryEssay): Promise<AdminChemistryEssay> {
    await this.withTransaction(async (client) => {
      await this.upsertAdminEssayWithClient(client, essay);
    });
    const saved = await this.getAdminEssayById(essay.id);
    if (!saved || saved.subject !== essay.subject) {
      throw new Error(`ID "${essay.id}" belongs to another subject and cannot be overwritten.`);
    }
    return saved;
  }

  async deleteAdminEssay(id: string): Promise<boolean> {
    const res = await this.pool.query(
      "DELETE FROM chemistry_essays WHERE id = $1 AND subject IN ('hoa-hoc-12', 'sinh-hoc-12')",
      [id],
    );
    return (res.rowCount ?? 0) > 0;
  }

  // ==================== HISTORY 12 ESSAYS (Q2, Q3 & Q4) + RECALL ====================
  private rowToAdminHistoryEssay(row: ChemistryEssayRow): AdminHistoryEssay {
    const meta = JSON.parse(row.media_json || '{}') as Partial<HistoryEssayMeta>;
    const groups = JSON.parse(row.steps_json || '[]') as HistoryRecallGroup[];
    const questionNumber: HistoryQuestionNumber =
      meta.questionNumber === 2 ? 2 : meta.questionNumber === 4 ? 4 : 3;
    return {
      id: row.id,
      subject: 'lich-su-12',
      lesson: row.lesson as LessonId,
      questionNumber,
      examRef: row.exam_ref,
      title: row.title,
      detailedMd: row.problem_md,
      conciseMd: row.full_solution_md,
      comparisonRows: Array.isArray(meta.comparisonRows) ? meta.comparisonRows : [],
      recallGroups: groups,
      recallEnabled: meta.recallEnabled !== false,
      sourceUrl: meta.sourceUrl ?? '',
      sourceSection: meta.sourceSection ?? 'PHẦN NỘI DUNG TỪ CÔ',
      reviewedAt: meta.reviewedAt ?? null,
      sortOrder: Number(row.sort_order),
      status: row.status as EssayStatus,
      createdAt: toIsoStringSafe(row.created_at),
      updatedAt: toIsoStringSafe(row.updated_at),
    };
  }

  private async getHistoryProgressMap(
    playerId: string,
  ): Promise<Map<string, StoredHistoryRecallProgress>> {
    const res = await this.pool.query<PlayerEssayProgressRow>(
      `SELECT p.* FROM player_essay_progress p
       JOIN chemistry_essays e ON e.id = p.essay_id
       WHERE p.player_id = $1 AND e.subject = 'lich-su-12'`,
      [playerId],
    );
    const map = new Map<string, StoredHistoryRecallProgress>();
    for (const r of res.rows) {
      map.set(r.essay_id, parseStoredHistoryRecallProgress(r.step_answers_json));
    }
    return map;
  }

  private async listPublishedHistoryEssaysInternal(): Promise<AdminHistoryEssay[]> {
    const res = await this.pool.query<ChemistryEssayRow>(
      `SELECT * FROM chemistry_essays
       WHERE subject = 'lich-su-12' AND status = 'published'
       ORDER BY sort_order ASC, id ASC`,
    );
    return res.rows.map((r) => this.rowToAdminHistoryEssay(r));
  }

  async getStudentHistoryEssayStudy(playerId: string): Promise<{
    essays: StudentHistoryEssayStudy[];
    mistakeSummary: HistoryRecallMistakeSummary;
  }> {
    const [published, progressMap] = await Promise.all([
      this.listPublishedHistoryEssaysInternal(),
      this.getHistoryProgressMap(playerId),
    ]);
    return {
      essays: published.map((e) => ({
        id: e.id,
        questionNumber: e.questionNumber,
        lesson: e.lesson,
        examRef: e.examRef,
        title: e.title,
        detailedMd: e.detailedMd,
        conciseMd: e.conciseMd,
        comparisonRows: e.comparisonRows,
        recallEnabled: e.recallEnabled,
        recallGroupCount: e.recallGroups.length,
        sortOrder: e.sortOrder,
      })),
      mistakeSummary: buildMistakeSummary(published, progressMap),
    };
  }

  async getStudentHistoryRecallPractice(
    playerId: string,
    mode: HistoryRecallMode,
    questionNumber?: HistoryQuestionNumber,
    useRephrased = false,
  ): Promise<{
    mode: HistoryRecallMode;
    groups: ClientHistoryRecallGroup[];
    mistakeSummary: HistoryRecallMistakeSummary;
  }> {
    const [published, progressMap] = await Promise.all([
      this.listPublishedHistoryEssaysInternal(),
      this.getHistoryProgressMap(playerId),
    ]);
    return {
      mode,
      groups: buildClientRecallGroups(published, progressMap, mode, questionNumber, useRephrased),
      mistakeSummary: buildMistakeSummary(published, progressMap),
    };
  }

  async gradeStudentHistoryRecall(
    playerId: string,
    mode: HistoryRecallMode,
    submissions: Array<{ essayId: string; groupId: string; selectedIds: string[] }>,
    useRephrasedOverride?: boolean,
  ): Promise<
    | { status: 'ok'; data: HistoryRecallGradeResponse }
    | { status: 'not_found' | 'disabled' | 'invalid_group' | 'invalid_option' }
  > {
    const [published, progressMap] = await Promise.all([
      this.listPublishedHistoryEssaysInternal(),
      this.getHistoryProgressMap(playerId),
    ]);
    if (published.length === 0) return { status: 'not_found' };

    const essayMap = new Map(published.map((e) => [e.id, e]));
    const nowIso = new Date().toISOString();
    const useRephrased = mode === 'mistake_review' || useRephrasedOverride === true;
    const results: HistoryRecallGroupGradeResult[] = [];
    const touchedEssayIds = new Set<string>();

    for (const sub of submissions) {
      const essay = essayMap.get(sub.essayId);
      if (!essay) return { status: 'not_found' };
      if (!essay.recallEnabled) return { status: 'disabled' };
      const group = essay.recallGroups.find((g) => g.id === sub.groupId);
      if (!group) return { status: 'invalid_group' };
      const validOptionIds = new Set(group.options.map((o) => o.id));
      if (sub.selectedIds.some((id) => !validOptionIds.has(id))) {
        return { status: 'invalid_option' };
      }

      const graded = gradeHistoryRecallGroup(essay, group, sub.selectedIds, useRephrased);
      results.push(graded);

      const curProg = progressMap.get(essay.id) ?? emptyHistoryRecallProgress();
      const nextProg = applyGradeResultToProgress(curProg, essay, group, graded, nowIso);
      progressMap.set(essay.id, nextProg);
      touchedEssayIds.add(essay.id);
    }

    await this.withTransaction(async (client) => {
      for (const essayId of touchedEssayIds) {
        const essay = essayMap.get(essayId)!;
        const prog = progressMap.get(essayId)!;
        const completedSteps = prog.masteredGroupIds.length;
        const totalSteps = essay.recallGroups.length;
        const isCompleted = completedSteps >= totalSteps && totalSteps > 0 ? 1 : 0;
        await client.query(
          `INSERT INTO player_essay_progress (
            player_id, essay_id, step_answers_json, step_results_json,
            completed_steps, total_steps, is_completed, revealed_solution, updated_at
          ) VALUES ($1, $2, $3, '{}', $4, $5, $6, 0, NOW())
          ON CONFLICT (player_id, essay_id) DO UPDATE SET
            step_answers_json = EXCLUDED.step_answers_json,
            completed_steps = EXCLUDED.completed_steps,
            total_steps = EXCLUDED.total_steps,
            is_completed = EXCLUDED.is_completed,
            updated_at = NOW()`,
          [playerId, essayId, JSON.stringify(prog), completedSteps, totalSteps, isCompleted],
        );
      }
    });

    const totalScore = Math.round(results.reduce((s, r) => s + r.score, 0) * 100) / 100;
    const maxTotalScore = results.reduce((s, r) => s + r.maxScore, 0);
    const accuracyPercent =
      maxTotalScore > 0 ? Math.round((totalScore / maxTotalScore) * 1000) / 10 : 0;
    const perfectGroupCount = results.filter((r) => r.isPerfect).length;

    return {
      status: 'ok',
      data: {
        mode,
        totalScore,
        maxTotalScore,
        accuracyPercent,
        perfectGroupCount,
        totalGroupCount: results.length,
        results,
        mistakeSummary: buildMistakeSummary(published, progressMap),
        gradedAt: nowIso,
      },
    };
  }

  async resetStudentHistoryRecallProgress(playerId: string): Promise<boolean> {
    const res = await this.pool.query(
      `DELETE FROM player_essay_progress
       WHERE player_id = $1
         AND essay_id IN (SELECT id FROM chemistry_essays WHERE subject = 'lich-su-12')`,
      [playerId],
    );
    return (res.rowCount ?? 0) > 0;
  }

  async listAdminHistoryEssays(): Promise<AdminHistoryEssay[]> {
    const res = await this.pool.query<ChemistryEssayRow>(
      `SELECT * FROM chemistry_essays
       WHERE subject = 'lich-su-12'
       ORDER BY sort_order ASC, id ASC`,
    );
    return res.rows.map((r) => this.rowToAdminHistoryEssay(r));
  }

  async getAdminHistoryEssay(id: string): Promise<AdminHistoryEssay | null> {
    const res = await this.pool.query<ChemistryEssayRow>(
      "SELECT * FROM chemistry_essays WHERE id = $1 AND subject = 'lich-su-12'",
      [id],
    );
    return res.rows[0] ? this.rowToAdminHistoryEssay(res.rows[0]) : null;
  }

  private async insertHistoryEssayIfMissingWithClient(
    client: PoolClient,
    essay: AdminHistoryEssay,
  ): Promise<void> {
    if (essay.subject !== 'lich-su-12') return;
    const meta: HistoryEssayMeta = {
      kind: 'history_recall_v1',
      questionNumber: essay.questionNumber,
      sourceUrl: essay.sourceUrl,
      sourceSection: essay.sourceSection,
      recallEnabled: essay.recallEnabled,
      reviewedAt: essay.reviewedAt,
      comparisonRows: essay.comparisonRows,
    };
    await client.query(
      `INSERT INTO chemistry_essays (
        id, subject, lesson, exam_ref, title, problem_md, media_json, steps_json,
        full_solution_md, difficulty, sort_order, status, created_at, updated_at
      ) VALUES (
        $1, 'lich-su-12', $2, $3, $4, $5, $6, $7,
        $8, 'thong_hieu', $9, $10, $11::timestamptz, $12::timestamptz
      )
      ON CONFLICT (id) DO NOTHING`,
      [
        essay.id,
        essay.lesson,
        essay.examRef,
        essay.title,
        essay.detailedMd,
        JSON.stringify(meta),
        JSON.stringify(essay.recallGroups),
        essay.conciseMd,
        essay.sortOrder,
        essay.status,
        essay.createdAt,
        essay.updatedAt,
      ],
    );
  }

  private async upsertAdminHistoryEssayWithClient(
    client: PoolClient,
    essay: AdminHistoryEssay,
  ): Promise<void> {
    if (essay.subject !== 'lich-su-12') {
      throw new Error(`upsertAdminHistoryEssay only allows lich-su-12, received ${essay.subject}`);
    }
    const meta: HistoryEssayMeta = {
      kind: 'history_recall_v1',
      questionNumber: essay.questionNumber,
      sourceUrl: essay.sourceUrl,
      sourceSection: essay.sourceSection,
      recallEnabled: essay.recallEnabled,
      reviewedAt: essay.reviewedAt,
      comparisonRows: essay.comparisonRows,
    };
    await client.query(
      `INSERT INTO chemistry_essays (
        id, subject, lesson, exam_ref, title, problem_md, media_json, steps_json,
        full_solution_md, difficulty, sort_order, status, created_at, updated_at
      ) VALUES (
        $1, 'lich-su-12', $2, $3, $4, $5, $6, $7,
        $8, 'thong_hieu', $9, $10, $11::timestamptz, $12::timestamptz
      )
      ON CONFLICT (id) DO UPDATE SET
        lesson = EXCLUDED.lesson,
        exam_ref = EXCLUDED.exam_ref,
        title = EXCLUDED.title,
        problem_md = EXCLUDED.problem_md,
        media_json = EXCLUDED.media_json,
        steps_json = EXCLUDED.steps_json,
        full_solution_md = EXCLUDED.full_solution_md,
        sort_order = EXCLUDED.sort_order,
        status = EXCLUDED.status,
        updated_at = EXCLUDED.updated_at
      WHERE chemistry_essays.subject = 'lich-su-12'`,
      [
        essay.id,
        essay.lesson,
        essay.examRef,
        essay.title,
        essay.detailedMd,
        JSON.stringify(meta),
        JSON.stringify(essay.recallGroups),
        essay.conciseMd,
        essay.sortOrder,
        essay.status,
        essay.createdAt,
        essay.updatedAt,
      ],
    );
  }

  async upsertAdminHistoryEssay(essay: AdminHistoryEssay): Promise<AdminHistoryEssay> {
    await this.withTransaction(async (client) => {
      await this.upsertAdminHistoryEssayWithClient(client, essay);
    });
    const saved = await this.getAdminHistoryEssay(essay.id);
    if (!saved) {
      throw new Error(`ID "${essay.id}" belongs to another subject and cannot be overwritten.`);
    }
    return saved;
  }
}
