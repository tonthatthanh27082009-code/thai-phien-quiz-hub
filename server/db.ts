import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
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
  type ClientEssayStep,
  type ClientHistoryRecallGroup,
  type ClientQuestion,
  type ClientShortAnswerConfig,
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
import { pickRandomUnique } from './random.js';
import {
  computeLiveProgress,
  gradeAttempt,
  isQuestionAnswered,
  sanitizeAndGradeEssayStep,
  sanitizeAnswerForQuestion,
} from './scoring.js';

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
  created_at: string;
  updated_at: string;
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

interface PlayerLessonProgressRow {
  lesson_id: string;
  is_completed: number;
  is_bookmarked: number;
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
  created_at: string;
  updated_at: string;
}

interface NotificationRow {
  id: string;
  title: string;
  content: string;
  priority: string;
  target: string;
  status: string;
  is_pinned: number;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

interface AdminNotificationRow extends NotificationRow {
  read_count: number;
}

interface StudentNotificationRow extends NotificationRow {
  read_at: string | null;
}

export interface KnowledgeSeedPayload {
  chapters: Array<{
    id: string;
    subject: SubjectId;
    title: string;
    description: string;
    sortOrder: number;
  }>;
  lessons: Array<{
    id: string;
    subject: SubjectId;
    chapterId: string;
    lessonKey: LessonId | null;
    title: string;
    summary: string;
    importance: KnowledgeImportance;
    sourceNote: string;
    sortOrder: number;
    status: KnowledgeStatus;
    contentMd: string;
    changeNote?: string;
  }>;
}

interface PlayerRow {
  player_id: string;
  display_name: string;
  created_at: string;
  last_seen_at: string;
}

export interface QuestionFilter {
  subject?: SubjectId | 'all';
  lesson?: LessonId | 'all';
  questionType?: QuestionType | 'all';
  difficulty?: DifficultyLevel | 'all';
  source?: QuestionSource | 'all';
  reviewStatus?: ReviewStatus | 'all';
  search?: string;
}

export interface BankStats {
  totalActive: number;
  approvedTotal: number;
  needsReviewTotal: number;
  approvedMcq: number;
  approvedTrueFalse: number;
  approvedShortAnswer: number;
  subjectCounts: SubjectCounts;
  byLesson: Record<
    string,
    { approved: number; mcq: number; trueFalse: number; shortAnswer: number; needsReview: number }
  >;
  byDifficulty: Record<DifficultyLevel, number>;
  bySource: Record<QuestionSource, number>;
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

export function toClientShortAnswerConfig(
  cfg: ShortAnswerConfig | null | undefined,
): ClientShortAnswerConfig | null {
  if (!cfg) return null;
  if (cfg.mode === 'calculation') {
    return {
      mode: 'calculation',
      unit: cfg.unit,
      roundingNote: cfg.roundingNote,
    };
  }
  if (cfg.mode === 'select_count') {
    return {
      mode: 'select_count',
      promptLabel: cfg.promptLabel,
      resultFormat: cfg.resultFormat,
      items: cfg.items.map(({ id, label }) => ({ id, label })),
    };
  }
  return {
    mode: 'text',
    placeholder: cfg.placeholder,
  };
}

export function toClientEssayStep(step: EssayStep): ClientEssayStep {
  if (step.type === 'number') {
    return {
      id: step.id,
      title: step.title,
      promptMd: step.promptMd,
      type: 'number',
      unit: step.unit,
      roundingNote: step.roundingNote,
      formulaHint: step.formulaHint,
    };
  }
  if (step.type === 'coefficients') {
    return {
      id: step.id,
      title: step.title,
      promptMd: step.promptMd,
      type: 'coefficients',
      equationSegments: step.equationSegments,
      conditionLabel: step.conditionLabel,
      formulaHint: step.formulaHint,
    };
  }
  if (step.type === 'text') {
    return {
      id: step.id,
      title: step.title,
      promptMd: step.promptMd,
      type: 'text',
      placeholder: step.placeholder,
      formulaHint: step.formulaHint,
    };
  }
  if (step.type === 'self_check') {
    return {
      id: step.id,
      title: step.title,
      promptMd: step.promptMd,
      type: 'self_check',
      placeholder: step.placeholder,
      formulaHint: step.formulaHint,
    };
  }
  return {
    id: step.id,
    title: step.title,
    promptMd: step.promptMd,
    type: 'multi_select',
    formulaHint: step.formulaHint,
    options: step.options.map(({ id, label }) => ({ id, label })),
  };
}

export function toClientQuestion(question: Question): ClientQuestion {
  return {
    id: question.id,
    subject: question.subject,
    lesson: question.lesson,
    questionType: question.questionType,
    questionText: question.questionText,
    passage: question.passage,
    options: question.options,
    statements: question.statements,
    shortAnswerConfig: toClientShortAnswerConfig(question.shortAnswerConfig),
    media: question.media ?? null,
    difficulty: question.difficulty,
    source: question.source,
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
    correctCount: row.correct_count,
    wrongCount: row.wrong_count,
    partialCount: row.partial_count,
    totalQuestions: row.total_questions,
    answeredCount: row.answered_count,
    tfStatementsCorrect: row.tf_statements_correct,
    tfStatementsTotal: row.tf_statements_total,
    accuracyPoints: row.accuracy_points,
    maxAccuracyPoints: row.max_accuracy_points,
    speedBonus: row.speed_bonus,
    accuracyPercent: row.accuracy_percent,
    score: row.score,
    completionTime: row.completion_time,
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
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function rowToKnowledgeVersion(row: KnowledgeVersionRow): KnowledgeLessonVersion {
  return {
    versionId: row.version_id,
    lessonId: row.lesson_id,
    versionNumber: row.version_number,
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

export interface QuizStoreOptions {
  dbPath: string;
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

export class QuizStore {
  readonly driver = 'sqlite' as const;
  private readonly db: DatabaseSync;
  private readonly subjectActivityCache = new Set<string>();

  constructor(options: QuizStoreOptions) {
    fs.mkdirSync(path.dirname(options.dbPath), { recursive: true });
    this.db = new DatabaseSync(options.dbPath);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec('PRAGMA foreign_keys = ON;');
    this.migrate();
    this.seedDefaults(options);
  }

  async init(): Promise<void> {
    // SQLite migration and seeding already completed synchronously in constructor.
  }

  close(): void {
    this.db.close();
  }

  private withTransaction<T>(fn: () => T): T {
    this.db.exec('BEGIN IMMEDIATE;');
    try {
      const result = fn();
      this.db.exec('COMMIT;');
      return result;
    } catch (err) {
      try {
        this.db.exec('ROLLBACK;');
      } catch {
        // Ignore rollback errors if transaction already ended.
      }
      throw err;
    }
  }

  private migrate(): void {
    this.db.exec(`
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

      CREATE INDEX IF NOT EXISTS idx_questions_active_status
        ON questions (is_deleted, review_status, lesson);

      CREATE TABLE IF NOT EXISTS attempts (
        attempt_id TEXT PRIMARY KEY,
        player_id TEXT NOT NULL,
        display_name TEXT NOT NULL,
        subject TEXT NOT NULL DEFAULT 'lich-su-12',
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
        accuracy_points REAL NOT NULL DEFAULT 0,
        max_accuracy_points REAL NOT NULL DEFAULT 0,
        speed_bonus REAL NOT NULL DEFAULT 0,
        accuracy_percent REAL NOT NULL DEFAULT 0,
        score REAL NOT NULL DEFAULT 0,
        completion_time INTEGER NOT NULL DEFAULT 0,
        started_at TEXT NOT NULL,
        completed_at TEXT,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (player_id) REFERENCES players(player_id)
      );

      CREATE INDEX IF NOT EXISTS idx_attempts_player
        ON attempts (player_id, status, started_at DESC);

      CREATE INDEX IF NOT EXISTS idx_attempts_leaderboard
        ON attempts (status, score DESC, completion_time ASC, completed_at ASC);

      CREATE TABLE IF NOT EXISTS app_settings (
        key TEXT PRIMARY KEY,
        value_json TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);

    // Non-destructive migrations for existing SQLite databases
    const questionCols = this.db.prepare('PRAGMA table_info(questions)').all() as Array<{
      name: string;
    }>;
    if (!questionCols.some((c) => c.name === 'short_answer_config_json')) {
      this.db.exec('ALTER TABLE questions ADD COLUMN short_answer_config_json TEXT;');
    }
    if (!questionCols.some((c) => c.name === 'media_json')) {
      this.db.exec('ALTER TABLE questions ADD COLUMN media_json TEXT;');
    }
    const attemptCols = this.db.prepare('PRAGMA table_info(attempts)').all() as Array<{ name: string }>;
    if (!attemptCols.some((c) => c.name === 'subject')) {
      this.db.exec("ALTER TABLE attempts ADD COLUMN subject TEXT NOT NULL DEFAULT 'lich-su-12';");
    }
    if (!attemptCols.some((c) => c.name === 'lesson_filter')) {
      this.db.exec('ALTER TABLE attempts ADD COLUMN lesson_filter TEXT;');
    }
    if (!attemptCols.some((c) => c.name === 'question_type_filter')) {
      this.db.exec('ALTER TABLE attempts ADD COLUMN question_type_filter TEXT;');
    }
    if (!attemptCols.some((c) => c.name === 'knowledge_lesson_id')) {
      this.db.exec('ALTER TABLE attempts ADD COLUMN knowledge_lesson_id TEXT;');
    }
    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_questions_subject_active
        ON questions (subject, is_deleted, review_status, lesson);
      CREATE INDEX IF NOT EXISTS idx_attempts_subject_leaderboard
        ON attempts (subject, status, score DESC, completion_time ASC, completed_at ASC);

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
        chapter_id TEXT NOT NULL,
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
        updated_at TEXT NOT NULL,
        FOREIGN KEY (chapter_id) REFERENCES knowledge_chapters(id)
      );

      CREATE INDEX IF NOT EXISTS idx_knowledge_lessons_subject
        ON knowledge_lessons (subject, chapter_id, sort_order ASC);
      CREATE INDEX IF NOT EXISTS idx_knowledge_lessons_published
        ON knowledge_lessons (subject, is_published, sort_order ASC);

      CREATE TABLE IF NOT EXISTS knowledge_lesson_versions (
        version_id TEXT PRIMARY KEY,
        lesson_id TEXT NOT NULL,
        version_number INTEGER NOT NULL,
        status TEXT NOT NULL,
        title TEXT NOT NULL,
        summary TEXT NOT NULL DEFAULT '',
        importance TEXT NOT NULL DEFAULT 'trong_tam',
        source_note TEXT NOT NULL DEFAULT '',
        content_md TEXT NOT NULL,
        change_note TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL,
        FOREIGN KEY (lesson_id) REFERENCES knowledge_lessons(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_knowledge_versions_lesson
        ON knowledge_lesson_versions (lesson_id, version_number DESC);

      CREATE TABLE IF NOT EXISTS player_lesson_progress (
        player_id TEXT NOT NULL,
        lesson_id TEXT NOT NULL,
        is_completed INTEGER NOT NULL DEFAULT 0,
        is_bookmarked INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (player_id, lesson_id),
        FOREIGN KEY (player_id) REFERENCES players(player_id),
        FOREIGN KEY (lesson_id) REFERENCES knowledge_lessons(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS student_feedback (
        id TEXT PRIMARY KEY,
        player_id TEXT NOT NULL,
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
        title TEXT NOT NULL CHECK (length(title) BETWEEN 5 AND 150),
        content TEXT NOT NULL CHECK (length(content) BETWEEN 10 AND 3000),
        drive_url TEXT CHECK (drive_url IS NULL OR length(drive_url) <= 500),
        status TEXT NOT NULL DEFAULT 'new' CHECK (
          status IN ('new', 'reviewing', 'accepted', 'resolved', 'rejected')
        ),
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (player_id) REFERENCES players(player_id)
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
        title TEXT NOT NULL CHECK (length(title) BETWEEN 3 AND 160),
        content TEXT NOT NULL CHECK (length(content) BETWEEN 5 AND 5000),
        priority TEXT NOT NULL DEFAULT 'normal' CHECK (
          priority IN ('normal', 'important', 'urgent')
        ),
        target TEXT NOT NULL DEFAULT 'all' CHECK (
          target IN ('all', 'lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12')
        ),
        status TEXT NOT NULL DEFAULT 'draft' CHECK (
          status IN ('draft', 'published')
        ),
        is_pinned INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        published_at TEXT
      );

      CREATE TABLE IF NOT EXISTS notification_reads (
        id TEXT PRIMARY KEY,
        notification_id TEXT NOT NULL,
        player_id TEXT NOT NULL,
        read_at TEXT NOT NULL,
        UNIQUE (notification_id, player_id),
        FOREIGN KEY (notification_id) REFERENCES notifications(id) ON DELETE CASCADE,
        FOREIGN KEY (player_id) REFERENCES players(player_id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS player_subject_activity (
        player_id TEXT NOT NULL,
        subject TEXT NOT NULL CHECK (subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12')),
        last_active_at TEXT NOT NULL,
        PRIMARY KEY (player_id, subject),
        FOREIGN KEY (player_id) REFERENCES players(player_id) ON DELETE CASCADE
      );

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
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_chemistry_essays_subject_order
        ON chemistry_essays (subject, status, sort_order ASC, id ASC);
      CREATE INDEX IF NOT EXISTS idx_chemistry_essays_lesson
        ON chemistry_essays (subject, lesson, sort_order ASC);

      CREATE TABLE IF NOT EXISTS player_essay_progress (
        player_id TEXT NOT NULL,
        essay_id TEXT NOT NULL,
        step_answers_json TEXT NOT NULL DEFAULT '{}',
        step_results_json TEXT NOT NULL DEFAULT '{}',
        completed_steps INTEGER NOT NULL DEFAULT 0,
        total_steps INTEGER NOT NULL DEFAULT 0,
        is_completed INTEGER NOT NULL DEFAULT 0,
        revealed_solution INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (player_id, essay_id),
        FOREIGN KEY (player_id) REFERENCES players(player_id) ON DELETE CASCADE,
        FOREIGN KEY (essay_id) REFERENCES chemistry_essays(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_player_essay_progress_player
        ON player_essay_progress (player_id, is_completed);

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
    `);
  }

  private seedDefaults(options: QuizStoreOptions): void {
    const now = new Date().toISOString();
    const insertSetting = this.db.prepare(
      'INSERT OR IGNORE INTO app_settings (key, value_json, updated_at) VALUES (?, ?, ?)',
    );
    insertSetting.run('access_code_hash', JSON.stringify(hashSecret(options.defaultAccessCode)), now);
    insertSetting.run(
      'admin_password_hash',
      JSON.stringify(hashSecret(options.defaultAdminPassword)),
      now,
    );
    insertSetting.run('scoring_config', JSON.stringify(DEFAULT_SCORING_CONFIG), now);

    const historyCountRow = this.db
      .prepare("SELECT COUNT(*) as total FROM questions WHERE subject = 'lich-su-12'")
      .get() as { total: number };
    if (historyCountRow.total === 0 && fs.existsSync(options.seedPath)) {
      const seedData = JSON.parse(fs.readFileSync(options.seedPath, 'utf8')) as Question[];
      this.bulkUpsertQuestions(seedData);
    }

    const geoSeedPath =
      options.geoSeedPath ?? path.resolve(path.dirname(options.seedPath), 'seed-geography-questions.json');
    const geoCountRow = this.db
      .prepare("SELECT COUNT(*) as total FROM questions WHERE subject = 'dia-ly-12'")
      .get() as { total: number };
    if (geoCountRow.total === 0 && fs.existsSync(geoSeedPath)) {
      const geoSeedData = JSON.parse(fs.readFileSync(geoSeedPath, 'utf8')) as Question[];
      if (geoSeedData.length > 0) {
        this.bulkUpsertQuestions(geoSeedData);
      }
    }

    const chemSeedPath =
      options.chemSeedPath ?? path.resolve(path.dirname(options.seedPath), 'seed-chemistry-questions.json');
    const chemCountRow = this.db
      .prepare("SELECT COUNT(*) as total FROM questions WHERE subject = 'hoa-hoc-12'")
      .get() as { total: number };
    if (chemCountRow.total === 0 && fs.existsSync(chemSeedPath)) {
      const chemSeedData = JSON.parse(fs.readFileSync(chemSeedPath, 'utf8')) as Question[];
      if (chemSeedData.length > 0) {
        this.bulkUpsertQuestions(chemSeedData);
      }
    }

    const bioSeedPath =
      options.bioSeedPath ?? path.resolve(path.dirname(options.seedPath), 'seed-biology-questions.json');
    const bioCountRow = this.db
      .prepare("SELECT COUNT(*) as total FROM questions WHERE subject = 'sinh-hoc-12'")
      .get() as { total: number };
    if (bioCountRow.total === 0 && fs.existsSync(bioSeedPath)) {
      const bioSeedData = JSON.parse(fs.readFileSync(bioSeedPath, 'utf8')) as Question[];
      if (bioSeedData.length > 0) {
        this.bulkUpsertQuestions(bioSeedData);
      }
    }

    const knowledgeSeedPath =
      options.knowledgeSeedPath ?? path.resolve(path.dirname(options.seedPath), 'seed-knowledge.json');
    const lessonCountRow = this.db
      .prepare('SELECT COUNT(*) as total FROM knowledge_lessons')
      .get() as { total: number };
    if (lessonCountRow.total === 0 && fs.existsSync(knowledgeSeedPath)) {
      const payload = JSON.parse(
        fs.readFileSync(knowledgeSeedPath, 'utf8'),
      ) as KnowledgeSeedPayload;
      this.seedKnowledgePayload(payload);
    }

    const chemKnowledgeSeedPath =
      options.chemKnowledgeSeedPath ??
      path.resolve(path.dirname(options.seedPath), 'seed-chemistry-knowledge.json');
    const chemLessonCountRow = this.db
      .prepare("SELECT COUNT(*) as total FROM knowledge_lessons WHERE subject = 'hoa-hoc-12'")
      .get() as { total: number };
    if (chemLessonCountRow.total === 0 && fs.existsSync(chemKnowledgeSeedPath)) {
      const chemKnowledgePayload = JSON.parse(
        fs.readFileSync(chemKnowledgeSeedPath, 'utf8'),
      ) as KnowledgeSeedPayload;
      this.seedKnowledgePayload(chemKnowledgePayload);
    }

    const bioKnowledgeSeedPath =
      options.bioKnowledgeSeedPath ??
      path.resolve(path.dirname(options.seedPath), 'seed-biology-knowledge.json');
    const bioLessonCountRow = this.db
      .prepare("SELECT COUNT(*) as total FROM knowledge_lessons WHERE subject = 'sinh-hoc-12'")
      .get() as { total: number };
    if (bioLessonCountRow.total === 0 && fs.existsSync(bioKnowledgeSeedPath)) {
      const bioKnowledgePayload = JSON.parse(
        fs.readFileSync(bioKnowledgeSeedPath, 'utf8'),
      ) as KnowledgeSeedPayload;
      this.seedKnowledgePayload(bioKnowledgePayload);
    }

    const chemEssaysSeedPath =
      options.chemEssaysSeedPath ??
      path.resolve(path.dirname(options.seedPath), 'seed-chemistry-essays.json');
    const essayCountRow = this.db
      .prepare("SELECT COUNT(*) as total FROM chemistry_essays WHERE subject = 'hoa-hoc-12'")
      .get() as { total: number };
    if (essayCountRow.total === 0 && fs.existsSync(chemEssaysSeedPath)) {
      const essays = JSON.parse(
        fs.readFileSync(chemEssaysSeedPath, 'utf8'),
      ) as AdminChemistryEssay[];
      if (essays.length > 0) {
        this.withTransaction(() => {
          for (const essay of essays) {
            this.upsertAdminEssay(essay);
          }
        });
      }
    }

    const bioEssaysSeedPath =
      options.bioEssaysSeedPath ??
      path.resolve(path.dirname(options.seedPath), 'seed-biology-essays.json');
    const bioEssayCountRow = this.db
      .prepare("SELECT COUNT(*) as total FROM chemistry_essays WHERE subject = 'sinh-hoc-12'")
      .get() as { total: number };
    if (bioEssayCountRow.total === 0 && fs.existsSync(bioEssaysSeedPath)) {
      const bioEssays = JSON.parse(
        fs.readFileSync(bioEssaysSeedPath, 'utf8'),
      ) as AdminChemistryEssay[];
      if (bioEssays.length > 0) {
        this.withTransaction(() => {
          for (const essay of bioEssays) {
            this.upsertAdminEssay(essay);
          }
        });
      }
    }

    const historyRecallSeedPath =
      options.historyRecallSeedPath ??
      path.resolve(path.dirname(options.seedPath), 'seed-history-recall.json');
    if (fs.existsSync(historyRecallSeedPath)) {
      const historyEssays = JSON.parse(
        fs.readFileSync(historyRecallSeedPath, 'utf8'),
      ) as AdminHistoryEssay[];
      if (historyEssays.length > 0) {
        const existingRows = this.db
          .prepare("SELECT id FROM chemistry_essays WHERE subject = 'lich-su-12'")
          .all() as Array<{ id: string }>;
        const existingIds = new Set(existingRows.map((r) => r.id));
        const missingEssays = historyEssays.filter((e) => !existingIds.has(e.id));
        if (missingEssays.length > 0) {
          this.withTransaction(() => {
            for (const essay of missingEssays) {
              this.insertHistoryEssayIfMissing(essay);
            }
          });
        }
      }
    }
  }

  // ==================== SETTINGS ====================
  private getSetting<T>(key: string): T | null {
    const row = this.db
      .prepare('SELECT value_json FROM app_settings WHERE key = ?')
      .get(key) as { value_json: string } | undefined;
    if (!row) return null;
    return JSON.parse(row.value_json) as T;
  }

  private setSetting(key: string, value: unknown): void {
    const now = new Date().toISOString();
    this.db
      .prepare(
        `INSERT INTO app_settings (key, value_json, updated_at)
         VALUES (?, ?, ?)
         ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`,
      )
      .run(key, JSON.stringify(value), now);
  }

  getAccessCodeHash(): string {
    return this.getSetting<string>('access_code_hash') ?? '';
  }

  setAccessCode(newCode: string): void {
    this.setSetting('access_code_hash', hashSecret(newCode));
  }

  getAdminPasswordHash(): string {
    return this.getSetting<string>('admin_password_hash') ?? '';
  }

  setAdminPassword(newPassword: string): void {
    this.setSetting('admin_password_hash', hashSecret(newPassword));
  }

  getScoringConfig(): ScoringConfig {
    return this.getSetting<ScoringConfig>('scoring_config') ?? { ...DEFAULT_SCORING_CONFIG };
  }

  setScoringConfig(config: ScoringConfig): ScoringConfig {
    this.setSetting('scoring_config', config);
    return config;
  }

  // ==================== PLAYERS ====================
  createPlayer(displayName: string): PlayerSession {
    const now = new Date().toISOString();
    const playerId = crypto.randomUUID();
    this.db
      .prepare(
        'INSERT INTO players (player_id, display_name, created_at, last_seen_at) VALUES (?, ?, ?, ?)',
      )
      .run(playerId, displayName, now, now);
    return { playerId, displayName, createdAt: now };
  }

  getPlayer(playerId: string): PlayerSession | null {
    const row = this.db
      .prepare('SELECT player_id, display_name, created_at, last_seen_at FROM players WHERE player_id = ?')
      .get(playerId) as PlayerRow | undefined;
    if (!row) return null;
    return {
      playerId: row.player_id,
      displayName: row.display_name,
      createdAt: row.created_at,
    };
  }

  updatePlayerName(playerId: string, displayName: string): PlayerSession | null {
    const now = new Date().toISOString();
    const res = this.db
      .prepare('UPDATE players SET display_name = ?, last_seen_at = ? WHERE player_id = ?')
      .run(displayName, now, playerId);
    if (res.changes === 0) return null;
    return this.getPlayer(playerId);
  }

  touchPlayer(playerId: string): void {
    this.db
      .prepare('UPDATE players SET last_seen_at = ? WHERE player_id = ?')
      .run(new Date().toISOString(), playerId);
  }

  // ==================== QUESTIONS ====================
  getApprovedQuestions(
    subject: SubjectId = 'lich-su-12',
    options?: { lesson?: LessonId | null; questionType?: QuestionTypeFilter },
  ): Question[] {
    const clauses = ["is_deleted = 0", "review_status = 'approved'", 'subject = ?'];
    const params: string[] = [subject];
    if (options?.lesson) {
      clauses.push('lesson = ?');
      params.push(options.lesson);
    }
    if (options?.questionType && options.questionType !== 'all') {
      clauses.push('question_type = ?');
      params.push(options.questionType);
    }
    const rows = this.db
      .prepare(`SELECT * FROM questions WHERE ${clauses.join(' AND ')} ORDER BY id ASC`)
      .all(...params) as unknown as QuestionRow[];
    return rows.map(rowToQuestion);
  }

  getLessonQuestionCounts(subject: SubjectId): Record<string, LessonQuestionCounts> {
    const rows = this.db
      .prepare(
        `SELECT lesson, question_type, COUNT(*) as total FROM questions
         WHERE is_deleted = 0 AND review_status = 'approved' AND subject = ?
         GROUP BY lesson, question_type`,
      )
      .all(subject) as Array<{ lesson: string; question_type: string; total: number }>;
    const map: Record<string, LessonQuestionCounts> = {};
    for (const r of rows) {
      if (!map[r.lesson]) {
        map[r.lesson] = { total: 0, mcq: 0, trueFalse: 0, shortAnswer: 0 };
      }
      map[r.lesson].total += r.total;
      if (r.question_type === 'mcq') map[r.lesson].mcq += r.total;
      else if (r.question_type === 'true_false') map[r.lesson].trueFalse += r.total;
      else if (r.question_type === 'short_answer') map[r.lesson].shortAnswer += r.total;
    }
    return map;
  }

  getApprovedCount(subject: SubjectId = 'lich-su-12'): number {
    const row = this.db
      .prepare(
        `SELECT COUNT(*) as total FROM questions
         WHERE is_deleted = 0 AND review_status = 'approved' AND subject = ?`,
      )
      .get(subject) as { total: number };
    return row.total;
  }

  getSubjectCounts(): SubjectCounts {
    const rows = this.db
      .prepare(
        `SELECT subject, COUNT(*) as total FROM questions
         WHERE is_deleted = 0 AND review_status = 'approved'
         GROUP BY subject`,
      )
      .all() as Array<{ subject: string; total: number }>;
    const counts: SubjectCounts = {
      'lich-su-12': 0,
      'dia-ly-12': 0,
      'hoa-hoc-12': 0,
      'sinh-hoc-12': 0,
    };
    for (const r of rows) {
      if (
        r.subject === 'lich-su-12' ||
        r.subject === 'dia-ly-12' ||
        r.subject === 'hoa-hoc-12' ||
        r.subject === 'sinh-hoc-12'
      ) {
        counts[r.subject] = r.total;
      }
    }
    return counts;
  }

  getQuestionById(id: string, includeDeleted = false): Question | null {
    const sql = includeDeleted
      ? 'SELECT * FROM questions WHERE id = ?'
      : 'SELECT * FROM questions WHERE id = ? AND is_deleted = 0';
    const row = this.db.prepare(sql).get(id) as unknown as QuestionRow | undefined;
    return row ? rowToQuestion(row) : null;
  }

  listQuestions(filter: QuestionFilter = {}): Question[] {
    const clauses = ['is_deleted = 0'];
    const params: (string | number)[] = [];

    if (filter.subject && filter.subject !== 'all') {
      clauses.push('subject = ?');
      params.push(filter.subject);
    }
    if (filter.lesson && filter.lesson !== 'all') {
      clauses.push('lesson = ?');
      params.push(filter.lesson);
    }
    if (filter.questionType && filter.questionType !== 'all') {
      clauses.push('question_type = ?');
      params.push(filter.questionType);
    }
    if (filter.difficulty && filter.difficulty !== 'all') {
      clauses.push('difficulty = ?');
      params.push(filter.difficulty);
    }
    if (filter.source && filter.source !== 'all') {
      clauses.push('source = ?');
      params.push(filter.source);
    }
    if (filter.reviewStatus && filter.reviewStatus !== 'all') {
      clauses.push('review_status = ?');
      params.push(filter.reviewStatus);
    }
    if (filter.search && filter.search.trim().length > 0) {
      const term = `%${filter.search.trim().toLowerCase()}%`;
      clauses.push(
        '(LOWER(id) LIKE ? OR LOWER(question_text) LIKE ? OR LOWER(COALESCE(passage, \'\')) LIKE ? OR LOWER(source_ref) LIKE ?)',
      );
      params.push(term, term, term, term);
    }

    const sql = `SELECT * FROM questions WHERE ${clauses.join(' AND ')} ORDER BY subject ASC, review_status ASC, lesson ASC, id ASC`;
    const rows = this.db.prepare(sql).all(...params) as unknown as QuestionRow[];
    return rows.map(rowToQuestion);
  }

  getAllActiveQuestionIds(): Set<string> {
    const rows = this.db
      .prepare('SELECT id FROM questions WHERE is_deleted = 0')
      .all() as { id: string }[];
    return new Set(rows.map((r) => r.id));
  }

  getBankStats(subject: SubjectId | 'all' = 'all'): BankStats {
    const all = this.listQuestions({ subject });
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
      subjectCounts: this.getSubjectCounts(),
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

  generateQuestionId(subject: SubjectId, lesson: LessonId): string {
    let prefix: string;
    if (subject === 'lich-su-12') {
      prefix = `LS12-${lesson.replace('bai-', 'B').toUpperCase()}`;
    } else if (subject === 'hoa-hoc-12') {
      const baiMatch = lesson.match(/^hoa-bai-(\d+)$/);
      const code = baiMatch ? `B${baiMatch[1]}` : 'KH';
      prefix = `HH12-${code}`;
    } else if (subject === 'sinh-hoc-12') {
      const baiMatch = lesson.match(/^sinh-bai-(\d+)$/);
      const code = baiMatch ? `B${baiMatch[1].padStart(2, '0')}` : 'KH';
      prefix = `SH12-${code}`;
    } else {
      const diaMap: Record<string, string> = {
        'dia-tu-nhien': 'TN',
        'dia-dan-cu': 'DC',
        'dia-kinh-te': 'KT',
        'dia-vung-kinh-te': 'VK',
        'dia-khac': 'KH',
      };
      const baiMatch = lesson.match(/^dia-bai-(\d+)$/);
      const code = baiMatch ? `B${baiMatch[1]}` : (diaMap[lesson] ?? 'KH');
      prefix = `DL12-${code}`;
    }
    const existing = this.db
      .prepare('SELECT id FROM questions WHERE id LIKE ?')
      .all(`${prefix}-%`) as { id: string }[];
    let maxNum = 0;
    for (const row of existing) {
      const match = row.id.match(/-(\d+)$/);
      if (match) {
        maxNum = Math.max(maxNum, Number.parseInt(match[1], 10));
      }
    }
    return `${prefix}-${String(maxNum + 1).padStart(3, '0')}`;
  }

  upsertQuestion(question: Question): Question {
    this.db
      .prepare(
        `INSERT INTO questions (
          id, subject, lesson, question_type, question_text, passage,
          options_json, statements_json, short_answer_config_json, media_json,
          correct_answer_json, explanation,
          difficulty, source, source_ref, review_status, review_note,
          is_deleted, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          subject = excluded.subject,
          lesson = excluded.lesson,
          question_type = excluded.question_type,
          question_text = excluded.question_text,
          passage = excluded.passage,
          options_json = excluded.options_json,
          statements_json = excluded.statements_json,
          short_answer_config_json = excluded.short_answer_config_json,
          media_json = excluded.media_json,
          correct_answer_json = excluded.correct_answer_json,
          explanation = excluded.explanation,
          difficulty = excluded.difficulty,
          source = excluded.source,
          source_ref = excluded.source_ref,
          review_status = excluded.review_status,
          review_note = excluded.review_note,
          is_deleted = 0,
          updated_at = excluded.updated_at`,
      )
      .run(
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
      );
    return this.getQuestionById(question.id)!;
  }

  bulkUpsertQuestions(questions: Question[]): { created: number; updated: number } {
    return this.withTransaction(() => {
      let created = 0;
      let updated = 0;
      const existsStmt = this.db.prepare('SELECT id, is_deleted FROM questions WHERE id = ?');
      for (const q of questions) {
        const existing = existsStmt.get(q.id) as { id: string; is_deleted: number } | undefined;
        if (existing && existing.is_deleted === 0) updated += 1;
        else created += 1;
        this.upsertQuestion(q);
      }
      return { created, updated };
    });
  }

  bulkUpdateQuestionReviewStatus(
    ids: string[],
    reviewStatus: ReviewStatus,
    reviewNote?: string | null,
  ): { updatedCount: number; updatedIds: string[] } {
    const uniqueIds = Array.from(new Set(ids.map((id) => id.trim()).filter(Boolean)));
    if (uniqueIds.length === 0) return { updatedCount: 0, updatedIds: [] };
    return this.withTransaction(() => {
      const now = new Date().toISOString();
      const updatedIds: string[] = [];
      const stmt =
        reviewNote !== undefined
          ? this.db.prepare(
              'UPDATE questions SET review_status = ?, review_note = ?, updated_at = ? WHERE id = ? AND is_deleted = 0',
            )
          : this.db.prepare(
              'UPDATE questions SET review_status = ?, updated_at = ? WHERE id = ? AND is_deleted = 0',
            );
      for (const id of uniqueIds) {
        const res =
          reviewNote !== undefined
            ? stmt.run(reviewStatus, reviewNote, now, id)
            : stmt.run(reviewStatus, now, id);
        if (Number(res.changes) > 0) updatedIds.push(id);
      }
      return { updatedCount: updatedIds.length, updatedIds };
    });
  }

  softDeleteQuestion(id: string): boolean {
    const res = this.db
      .prepare('UPDATE questions SET is_deleted = 1, updated_at = ? WHERE id = ? AND is_deleted = 0')
      .run(new Date().toISOString(), id);
    return res.changes > 0;
  }

  // ==================== ATTEMPTS ====================
  createAttempt(
    player: PlayerSession,
    subject: SubjectId,
    questionCount: number,
    options?: {
      lesson?: LessonId | null;
      questionType?: QuestionTypeFilter;
      knowledgeLessonId?: string | null;
    },
  ): ActiveAttemptResponse {
    return this.withTransaction(() => {
      const lessonFilter = options?.lesson ?? null;
      const questionTypeFilter: QuestionTypeFilter = options?.questionType ?? 'all';
      const knowledgeLessonId = options?.knowledgeLessonId ?? null;

      const pool = this.getApprovedQuestions(subject, {
        lesson: lessonFilter,
        questionType: questionTypeFilter,
      });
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
      const scoringConfig = this.getScoringConfig();
      const attemptId = crypto.randomUUID();
      const now = new Date().toISOString();
      const maxAccuracyPoints = Math.round(questionCount * scoringConfig.basePointsPerQuestion * 100) / 100;

      // Mark any older unfinished attempts for this player as abandoned so home resume stays unambiguous.
      this.db
        .prepare(
          `UPDATE attempts SET status = 'abandoned', updated_at = ?
           WHERE player_id = ? AND status = 'in_progress'`,
        )
        .run(now, player.playerId);

      this.db
        .prepare(
          `INSERT INTO attempts (
            attempt_id, player_id, display_name, subject,
            lesson_filter, question_type_filter, knowledge_lesson_id,
            status, selected_question_ids_json, question_snapshots_json, answers_json,
            scoring_config_json, total_questions, max_accuracy_points,
            started_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, 'in_progress', ?, ?, '{}', ?, ?, ?, ?, ?)`,
        )
        .run(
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

  getActiveAttemptForPlayer(playerId: string): AttemptSummary | null {
    const row = this.db
      .prepare(
        `SELECT * FROM attempts
         WHERE player_id = ? AND status = 'in_progress'
         ORDER BY started_at DESC
         LIMIT 1`,
      )
      .get(playerId) as unknown as AttemptRow | undefined;
    if (!row) return null;
    const summary = rowToAttemptSummary(row);
    summary.completionTime = Math.max(
      0,
      Math.floor((Date.now() - Date.parse(row.started_at)) / 1000),
    );
    return summary;
  }

  getRecentSubmittedAttempts(playerId: string, limit = 15): AttemptSummary[] {
    const rows = this.db
      .prepare(
        `SELECT * FROM attempts
         WHERE player_id = ? AND status = 'submitted'
         ORDER BY completed_at DESC
         LIMIT ?`,
      )
      .all(playerId, limit) as unknown as AttemptRow[];
    return rows.map(rowToAttemptSummary);
  }

  getAttemptForOwner(
    attemptId: string,
    playerId: string,
  ):
    | { kind: 'not_found' }
    | { kind: 'forbidden' }
    | { kind: 'abandoned' }
    | { kind: 'in_progress'; data: ActiveAttemptResponse }
    | { kind: 'submitted'; data: SubmittedAttemptResponse } {
    const row = this.db
      .prepare('SELECT * FROM attempts WHERE attempt_id = ?')
      .get(attemptId) as unknown as AttemptRow | undefined;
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
          totalQuestions: row.total_questions,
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

    const graded = gradeAttempt(snapshots, answers, row.completion_time, scoringConfig, {
      onlyAnswered: row.answered_count > 0 && row.total_questions === row.answered_count,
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

  answerQuestion(
    attemptId: string,
    playerId: string,
    questionId: string,
    rawAnswer: unknown,
  ):
    | { status: 'ok'; data: AnswerQuestionResponse }
    | {
        status:
          | 'not_found'
          | 'forbidden'
          | 'closed'
          | 'question_not_found'
          | 'already_answered'
          | 'invalid_answer';
      } {
    return this.withTransaction(() => {
      const row = this.db
        .prepare('SELECT * FROM attempts WHERE attempt_id = ?')
        .get(attemptId) as unknown as AttemptRow | undefined;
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
      this.db
        .prepare(
          `UPDATE attempts SET
            answers_json = ?,
            answered_count = ?,
            correct_count = ?,
            partial_count = ?,
            wrong_count = ?,
            tf_statements_correct = ?,
            tf_statements_total = ?,
            accuracy_points = ?,
            accuracy_percent = ?,
            score = ?,
            updated_at = ?
           WHERE attempt_id = ? AND status = 'in_progress'`,
        )
        .run(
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

  saveAttemptProgress(
    attemptId: string,
    playerId: string,
    rawAnswers: Record<string, unknown>,
  ): { status: 'ok'; answeredCount: number; updatedAt: string } | { status: 'not_found' | 'forbidden' | 'closed' } {
    const row = this.db
      .prepare('SELECT * FROM attempts WHERE attempt_id = ?')
      .get(attemptId) as unknown as AttemptRow | undefined;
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
        // Never allow PATCH /progress to overwrite or clear already-locked answers.
        mergedAnswers[q.id] = locked;
        answeredCount += 1;
        continue;
      }
      // Only persist incomplete draft selections for unlocked True/False questions.
      const draft = sanitizeAnswerForQuestion(q, rawAnswers[q.id]);
      if (draft !== null && !isQuestionAnswered(q, draft)) {
        mergedAnswers[q.id] = draft;
      }
    }

    const now = new Date().toISOString();
    this.db
      .prepare(
        `UPDATE attempts
         SET answers_json = ?, answered_count = ?, updated_at = ?
         WHERE attempt_id = ? AND status = 'in_progress'`,
      )
      .run(JSON.stringify(mergedAnswers), answeredCount, now, attemptId);

    return { status: 'ok', answeredCount, updatedAt: now };
  }

  abandonAttempt(attemptId: string, playerId: string): boolean {
    const res = this.db
      .prepare(
        `UPDATE attempts
         SET status = 'abandoned', updated_at = ?
         WHERE attempt_id = ? AND player_id = ? AND status = 'in_progress'`,
      )
      .run(new Date().toISOString(), attemptId, playerId);
    return res.changes > 0;
  }

  submitAttempt(
    attemptId: string,
    playerId: string,
  ):
    | { status: 'ok'; data: SubmittedAttemptResponse }
    | { status: 'not_found' | 'forbidden' | 'already_submitted' | 'abandoned' | 'no_answers' } {
    return this.withTransaction(() => {
      const row = this.db
        .prepare('SELECT * FROM attempts WHERE attempt_id = ?')
        .get(attemptId) as unknown as AttemptRow | undefined;
      if (!row) return { status: 'not_found' };
      if (row.player_id !== playerId) return { status: 'forbidden' };
      if (row.status === 'submitted') return { status: 'already_submitted' };
      if (row.status === 'abandoned') return { status: 'abandoned' };

      const snapshots = JSON.parse(row.question_snapshots_json) as Question[];
      const scoringConfig = JSON.parse(row.scoring_config_json) as ScoringConfig;
      const lockedAnswers = JSON.parse(row.answers_json) as Record<string, unknown>;

      const nowMs = Date.now();
      const completedAt = new Date(nowMs).toISOString();
      const completionTime = Math.max(1, Math.floor((nowMs - Date.parse(row.started_at)) / 1000));

      const graded = gradeAttempt(snapshots, lockedAnswers, completionTime, scoringConfig, {
        onlyAnswered: true,
      });

      if (graded.answeredCount === 0) {
        return { status: 'no_answers' };
      }

      const answeredIds = graded.items.map((item) => item.id);

      const updateRes = this.db
        .prepare(
          `UPDATE attempts SET
            status = 'submitted',
            total_questions = ?,
            answers_json = ?,
            correct_count = ?,
            partial_count = ?,
            wrong_count = ?,
            answered_count = ?,
            tf_statements_correct = ?,
            tf_statements_total = ?,
            accuracy_points = ?,
            max_accuracy_points = ?,
            speed_bonus = ?,
            accuracy_percent = ?,
            score = ?,
            completion_time = ?,
            completed_at = ?,
            updated_at = ?
           WHERE attempt_id = ? AND status = 'in_progress'`,
        )
        .run(
          graded.answeredCount,
          JSON.stringify(graded.cleanAnswers),
          graded.correctCount,
          graded.partialCount,
          graded.wrongCount,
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
        );

      if (updateRes.changes === 0) {
        return { status: 'already_submitted' };
      }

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
  getLeaderboard(
    period: LeaderboardPeriod,
    currentPlayerId: string | null,
    subject: SubjectId | 'all' = 'all',
    limit = 100,
  ): LeaderboardEntry[] {
    const startIso = getPeriodStartIso(period);
    const clauses = ["status = 'submitted'"];
    const params: (string | number)[] = [];

    if (subject !== 'all') {
      clauses.push('subject = ?');
      params.push(subject);
    }
    if (startIso) {
      clauses.push('completed_at >= ?');
      params.push(startIso);
    }
    params.push(limit);

    const sql = `
      SELECT attempt_id, player_id, display_name, subject, score, accuracy_points, speed_bonus,
             accuracy_percent, correct_count, total_questions, completion_time, completed_at
      FROM attempts
      WHERE ${clauses.join(' AND ')}
      ORDER BY score DESC, completion_time ASC, completed_at ASC, attempt_id ASC
      LIMIT ?
    `;

    const rows = this.db.prepare(sql).all(...params) as Array<{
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
    }>;

    return rows.map((row, index) => ({
      rank: index + 1,
      attemptId: row.attempt_id,
      playerId: row.player_id,
      displayName: row.display_name,
      subject: normalizeSubjectId(row.subject),
      score: row.score,
      accuracyPoints: row.accuracy_points,
      speedBonus: row.speed_bonus,
      accuracyPercent: row.accuracy_percent,
      correctCount: row.correct_count,
      totalQuestions: row.total_questions,
      completionTime: row.completion_time,
      completedAt: row.completed_at,
      isCurrentPlayer: currentPlayerId !== null && row.player_id === currentPlayerId,
    }));
  }

  getAdminLeaderboard(filter: {
    subject?: SubjectId | 'all';
    search?: string;
  } = {}): { entries: LeaderboardEntry[]; players: AdminLeaderboardPlayerSummary[] } {
    const clauses = ["status = 'submitted'"];
    const params: string[] = [];

    if (filter.subject && filter.subject !== 'all') {
      clauses.push('subject = ?');
      params.push(filter.subject);
    }
    if (filter.search && filter.search.trim().length > 0) {
      const term = `%${filter.search.trim().toLowerCase()}%`;
      clauses.push('(LOWER(display_name) LIKE ? OR LOWER(player_id) LIKE ?)');
      params.push(term, term);
    }

    const sql = `
      SELECT attempt_id, player_id, display_name, subject, score, accuracy_points, speed_bonus,
             accuracy_percent, correct_count, total_questions, completion_time, completed_at
      FROM attempts
      WHERE ${clauses.join(' AND ')}
      ORDER BY score DESC, completion_time ASC, completed_at ASC, attempt_id ASC
      LIMIT 500
    `;

    const rows = this.db.prepare(sql).all(...params) as Array<{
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
    }>;

    const entries: LeaderboardEntry[] = rows.map((row, index) => ({
      rank: index + 1,
      attemptId: row.attempt_id,
      playerId: row.player_id,
      displayName: row.display_name,
      subject: normalizeSubjectId(row.subject),
      score: row.score,
      accuracyPoints: row.accuracy_points,
      speedBonus: row.speed_bonus,
      accuracyPercent: row.accuracy_percent,
      correctCount: row.correct_count,
      totalQuestions: row.total_questions,
      completionTime: row.completion_time,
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

  deleteSubmittedAttempt(attemptId: string): boolean {
    return this.withTransaction(() => {
      const res = this.db
        .prepare("DELETE FROM attempts WHERE attempt_id = ? AND status = 'submitted'")
        .run(attemptId);
      return Number(res.changes) > 0;
    });
  }

  deletePlayerLeaderboardAttempts(playerId: string, subject: SubjectId | 'all' = 'all'): number {
    return this.withTransaction(() => {
      const res =
        subject === 'all'
          ? this.db
              .prepare("DELETE FROM attempts WHERE player_id = ? AND status = 'submitted'")
              .run(playerId)
          : this.db
              .prepare(
                "DELETE FROM attempts WHERE player_id = ? AND status = 'submitted' AND subject = ?",
              )
              .run(playerId, subject);
      return Number(res.changes);
    });
  }

  getTotalPlayersAndAttempts(): { players: number; submittedAttempts: number } {
    const p = this.db.prepare('SELECT COUNT(*) as c FROM players').get() as { c: number };
    const a = this.db
      .prepare("SELECT COUNT(*) as c FROM attempts WHERE status = 'submitted'")
      .get() as { c: number };
    return { players: p.c, submittedAttempts: a.c };
  }

  // ==================== KNOWLEDGE HUB & VERSIONED CMS ====================
  private seedKnowledgePayload(payload: KnowledgeSeedPayload): void {
    const now = new Date().toISOString();
    this.withTransaction(() => {
      const insertChapter = this.db.prepare(
        `INSERT OR IGNORE INTO knowledge_chapters (
          id, subject, title, description, sort_order, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const ch of payload.chapters) {
        insertChapter.run(ch.id, ch.subject, ch.title, ch.description, ch.sortOrder, now, now);
      }

      const insertLesson = this.db.prepare(
        `INSERT OR IGNORE INTO knowledge_lessons (
          id, subject, chapter_id, lesson_key, title, summary, importance, source_note,
          sort_order, status, content_md,
          published_title, published_summary, published_importance, published_source_note, published_content_md,
          published_version, current_version, has_unpublished_changes, is_published, published_at,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?, ?, ?, ?)`,
      );
      const insertVersion = this.db.prepare(
        `INSERT INTO knowledge_lesson_versions (
          version_id, lesson_id, version_number, status, title, summary, importance,
          source_note, content_md, change_note, created_at
        ) VALUES (?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );

      for (const ls of payload.lessons) {
        const isPub = ls.status === 'published' ? 1 : 0;
        const res = insertLesson.run(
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
        );
        if (Number(res.changes) > 0) {
          insertVersion.run(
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
          );
        }
      }
    });
  }

  private getPlayerProgressMap(playerId?: string | null): Map<string, { isCompleted: boolean; isBookmarked: boolean }> {
    const map = new Map<string, { isCompleted: boolean; isBookmarked: boolean }>();
    if (!playerId) return map;
    const rows = this.db
      .prepare('SELECT lesson_id, is_completed, is_bookmarked FROM player_lesson_progress WHERE player_id = ?')
      .all(playerId) as unknown as PlayerLessonProgressRow[];
    for (const r of rows) {
      map.set(r.lesson_id, {
        isCompleted: r.is_completed === 1,
        isBookmarked: r.is_bookmarked === 1,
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
    const counts = row.lesson_key && qCounts[row.lesson_key]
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
      sortOrder: row.sort_order,
      publishedVersion: row.published_version,
      publishedAt: row.published_at,
      isCompleted: prog.isCompleted,
      isBookmarked: prog.isBookmarked,
      questionCounts: counts,
    };
  }

  getKnowledgeHub(subject: SubjectId, playerId?: string | null): KnowledgeHubResponse {
    const chapters = (
      this.db
        .prepare('SELECT * FROM knowledge_chapters WHERE subject = ? ORDER BY sort_order ASC, created_at ASC')
        .all(subject) as unknown as KnowledgeChapterRow[]
    ).map(rowToKnowledgeChapter);

    const rows = this.db
      .prepare(
        `SELECT l.* FROM knowledge_lessons l
         JOIN knowledge_chapters c ON c.id = l.chapter_id
         WHERE l.subject = ? AND l.is_published = 1 AND l.published_content_md IS NOT NULL
         ORDER BY c.sort_order ASC, l.sort_order ASC, l.created_at ASC`,
      )
      .all(subject) as unknown as KnowledgeLessonRow[];

    const progressMap = this.getPlayerProgressMap(playerId);
    const qCounts = this.getLessonQuestionCounts(subject);
    const lessons = rows.map((row) => this.mapRowToStudentSummary(row, progressMap, qCounts));

    // Only keep chapters that have at least 1 published lesson for students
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

  getPublishedKnowledgeLesson(lessonId: string, playerId?: string | null): KnowledgeLessonDetail | null {
    const row = this.db
      .prepare(
        `SELECT * FROM knowledge_lessons
         WHERE id = ? AND is_published = 1 AND published_content_md IS NOT NULL`,
      )
      .get(lessonId) as unknown as KnowledgeLessonRow | undefined;
    if (!row) return null;

    const subject = normalizeSubjectId(row.subject);
    const chapter = this.db
      .prepare('SELECT title FROM knowledge_chapters WHERE id = ?')
      .get(row.chapter_id) as { title: string } | undefined;

    const ordered = this.db
      .prepare(
        `SELECT l.id, COALESCE(l.published_title, l.title) as title FROM knowledge_lessons l
         JOIN knowledge_chapters c ON c.id = l.chapter_id
         WHERE l.subject = ? AND l.is_published = 1 AND l.published_content_md IS NOT NULL
         ORDER BY c.sort_order ASC, l.sort_order ASC, l.created_at ASC`,
      )
      .all(subject) as Array<{ id: string; title: string }>;

    const idx = ordered.findIndex((item) => item.id === row.id);
    const prevLesson = idx > 0 ? ordered[idx - 1] : null;
    const nextLesson = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : null;

    const progressMap = this.getPlayerProgressMap(playerId);
    const qCounts = this.getLessonQuestionCounts(subject);
    const summary = this.mapRowToStudentSummary(row, progressMap, qCounts);

    return {
      ...summary,
      contentMd: row.published_content_md!,
      chapterTitle: chapter?.title ?? '',
      prevLesson,
      nextLesson,
    };
  }

  updatePlayerLessonProgress(
    playerId: string,
    lessonId: string,
    patch: { isCompleted?: boolean; isBookmarked?: boolean },
  ): { lessonId: string; isCompleted: boolean; isBookmarked: boolean } | null {
    const exists = this.db
      .prepare('SELECT id FROM knowledge_lessons WHERE id = ? AND is_published = 1')
      .get(lessonId);
    if (!exists) return null;

    const current = this.db
      .prepare(
        'SELECT is_completed, is_bookmarked FROM player_lesson_progress WHERE player_id = ? AND lesson_id = ?',
      )
      .get(playerId, lessonId) as { is_completed: number; is_bookmarked: number } | undefined;

    const nextCompleted =
      patch.isCompleted !== undefined ? (patch.isCompleted ? 1 : 0) : (current?.is_completed ?? 0);
    const nextBookmarked =
      patch.isBookmarked !== undefined ? (patch.isBookmarked ? 1 : 0) : (current?.is_bookmarked ?? 0);
    const now = new Date().toISOString();

    this.db
      .prepare(
        `INSERT INTO player_lesson_progress (player_id, lesson_id, is_completed, is_bookmarked, updated_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(player_id, lesson_id) DO UPDATE SET
           is_completed = excluded.is_completed,
           is_bookmarked = excluded.is_bookmarked,
           updated_at = excluded.updated_at`,
      )
      .run(playerId, lessonId, nextCompleted, nextBookmarked, now);

    return {
      lessonId,
      isCompleted: nextCompleted === 1,
      isBookmarked: nextBookmarked === 1,
    };
  }

  getPublishedKnowledgeCounts(): SubjectCounts {
    const rows = this.db
      .prepare(
        `SELECT subject, COUNT(*) as total FROM knowledge_lessons
         WHERE is_published = 1 AND published_content_md IS NOT NULL
         GROUP BY subject`,
      )
      .all() as Array<{ subject: string; total: number }>;
    const counts: SubjectCounts = {
      'lich-su-12': 0,
      'dia-ly-12': 0,
      'hoa-hoc-12': 0,
      'sinh-hoc-12': 0,
    };
    for (const r of rows) {
      if (
        r.subject === 'lich-su-12' ||
        r.subject === 'dia-ly-12' ||
        r.subject === 'hoa-hoc-12' ||
        r.subject === 'sinh-hoc-12'
      ) {
        counts[r.subject] = r.total;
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
      sortOrder: row.sort_order,
      status: row.status as KnowledgeStatus,
      contentMd: row.content_md,
      isPublished: row.is_published === 1,
      hasUnpublishedChanges: row.has_unpublished_changes === 1,
      currentVersion: row.current_version,
      publishedVersion: row.published_version,
      publishedTitle: row.published_title,
      publishedAt: row.published_at,
      questionCounts: counts,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  listAdminKnowledge(subject: SubjectId | 'all' = 'all'): {
    chapters: KnowledgeChapter[];
    lessons: AdminKnowledgeLesson[];
  } {
    const chapters = (
      subject === 'all'
        ? this.db
            .prepare('SELECT * FROM knowledge_chapters ORDER BY subject ASC, sort_order ASC, created_at ASC')
            .all()
        : this.db
            .prepare('SELECT * FROM knowledge_chapters WHERE subject = ? ORDER BY sort_order ASC, created_at ASC')
            .all(subject)
    ) as unknown as KnowledgeChapterRow[];

    const lessonRows = (
      subject === 'all'
        ? this.db
            .prepare(
              `SELECT l.* FROM knowledge_lessons l
               JOIN knowledge_chapters c ON c.id = l.chapter_id
               ORDER BY l.subject ASC, c.sort_order ASC, l.sort_order ASC, l.created_at ASC`,
            )
            .all()
        : this.db
            .prepare(
              `SELECT l.* FROM knowledge_lessons l
               JOIN knowledge_chapters c ON c.id = l.chapter_id
               WHERE l.subject = ?
               ORDER BY c.sort_order ASC, l.sort_order ASC, l.created_at ASC`,
            )
            .all(subject)
    ) as unknown as KnowledgeLessonRow[];

    const qCountsBySubject: Record<SubjectId, Record<string, LessonQuestionCounts>> = {
      'lich-su-12': this.getLessonQuestionCounts('lich-su-12'),
      'dia-ly-12': this.getLessonQuestionCounts('dia-ly-12'),
      'hoa-hoc-12': this.getLessonQuestionCounts('hoa-hoc-12'),
      'sinh-hoc-12': this.getLessonQuestionCounts('sinh-hoc-12'),
    };

    return {
      chapters: chapters.map(rowToKnowledgeChapter),
      lessons: lessonRows.map((r) => this.mapRowToAdminLesson(r, qCountsBySubject)),
    };
  }

  getAdminKnowledgeLesson(id: string): AdminKnowledgeLesson | null {
    const row = this.db
      .prepare('SELECT * FROM knowledge_lessons WHERE id = ?')
      .get(id) as unknown as KnowledgeLessonRow | undefined;
    if (!row) return null;
    const qCountsBySubject: Record<SubjectId, Record<string, LessonQuestionCounts>> = {
      'lich-su-12': this.getLessonQuestionCounts('lich-su-12'),
      'dia-ly-12': this.getLessonQuestionCounts('dia-ly-12'),
      'hoa-hoc-12': this.getLessonQuestionCounts('hoa-hoc-12'),
      'sinh-hoc-12': this.getLessonQuestionCounts('sinh-hoc-12'),
    };
    return this.mapRowToAdminLesson(row, qCountsBySubject);
  }

  createKnowledgeChapter(input: {
    id?: string;
    subject: SubjectId;
    title: string;
    description: string;
    sortOrder?: number;
  }): KnowledgeChapter {
    const now = new Date().toISOString();
    const chapterPrefix =
      input.subject === 'dia-ly-12'
        ? 'dl'
        : input.subject === 'hoa-hoc-12'
          ? 'hh'
          : input.subject === 'sinh-hoc-12'
            ? 'sh'
            : 'ls';
    const id = input.id?.trim() || `ch-${chapterPrefix}-${crypto.randomUUID().slice(0, 8)}`;
    const maxOrder = this.db
      .prepare('SELECT COALESCE(MAX(sort_order), 0) as m FROM knowledge_chapters WHERE subject = ?')
      .get(input.subject) as { m: number };
    const sortOrder = input.sortOrder && input.sortOrder > 0 ? input.sortOrder : maxOrder.m + 10;

    this.db
      .prepare(
        `INSERT INTO knowledge_chapters (id, subject, title, description, sort_order, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(id, input.subject, input.title, input.description, sortOrder, now, now);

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

  updateKnowledgeChapter(
    id: string,
    input: { title: string; description: string; sortOrder: number },
  ): KnowledgeChapter | null {
    const now = new Date().toISOString();
    const res = this.db
      .prepare(
        `UPDATE knowledge_chapters
         SET title = ?, description = ?, sort_order = ?, updated_at = ?
         WHERE id = ?`,
      )
      .run(input.title, input.description, input.sortOrder, now, id);
    if (Number(res.changes) === 0) return null;
    const row = this.db
      .prepare('SELECT * FROM knowledge_chapters WHERE id = ?')
      .get(id) as unknown as KnowledgeChapterRow;
    return rowToKnowledgeChapter(row);
  }

  deleteKnowledgeChapter(id: string): { ok: boolean; error?: string } {
    const count = this.db
      .prepare('SELECT COUNT(*) as c FROM knowledge_lessons WHERE chapter_id = ?')
      .get(id) as { c: number };
    if (count.c > 0) {
      return {
        ok: false,
        error: `Chương này đang chứa ${count.c} bài học. Hãy chuyển hoặc xóa các bài học trước khi xóa chương.`,
      };
    }
    const res = this.db.prepare('DELETE FROM knowledge_chapters WHERE id = ?').run(id);
    if (Number(res.changes) === 0) {
      return { ok: false, error: 'Không tìm thấy chương/chủ đề cần xóa.' };
    }
    return { ok: true };
  }

  createKnowledgeLesson(input: {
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
  }): AdminKnowledgeLesson {
    return this.withTransaction(() => {
      const ch = this.db
        .prepare('SELECT id, subject FROM knowledge_chapters WHERE id = ?')
        .get(input.chapterId) as { id: string; subject: string } | undefined;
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
      const id =
        input.id?.trim() ||
        `${lessonPrefix}-${crypto.randomUUID().slice(0, 8)}`;
      const maxOrder = this.db
        .prepare('SELECT COALESCE(MAX(sort_order), 0) as m FROM knowledge_lessons WHERE chapter_id = ?')
        .get(input.chapterId) as { m: number };
      const sortOrder = input.sortOrder && input.sortOrder > 0 ? input.sortOrder : maxOrder.m + 10;
      const status: KnowledgeStatus = input.status ?? 'draft';
      const isPub = status === 'published' ? 1 : 0;

      this.db
        .prepare(
          `INSERT INTO knowledge_lessons (
            id, subject, chapter_id, lesson_key, title, summary, importance, source_note,
            sort_order, status, content_md,
            published_title, published_summary, published_importance, published_source_note, published_content_md,
            published_version, current_version, has_unpublished_changes, is_published, published_at,
            created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?, ?, ?, ?)`,
        )
        .run(
          id,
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
        );

      this.db
        .prepare(
          `INSERT INTO knowledge_lesson_versions (
            version_id, lesson_id, version_number, status, title, summary, importance,
            source_note, content_md, change_note, created_at
          ) VALUES (?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
          crypto.randomUUID(),
          id,
          status,
          input.title,
          input.summary,
          input.importance,
          input.sourceNote,
          input.contentMd,
          input.changeNote?.trim() || 'Tạo bài học mới',
          now,
        );

      return this.getAdminKnowledgeLesson(id)!;
    });
  }

  updateKnowledgeLesson(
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
  ): AdminKnowledgeLesson | null {
    return this.withTransaction(() => {
      const existing = this.db
        .prepare('SELECT * FROM knowledge_lessons WHERE id = ?')
        .get(id) as unknown as KnowledgeLessonRow | undefined;
      if (!existing) return null;

      const ch = this.db
        .prepare('SELECT id, subject FROM knowledge_chapters WHERE id = ?')
        .get(input.chapterId) as { id: string; subject: string } | undefined;
      if (!ch || ch.subject !== existing.subject) {
        throw new Error('Chương/chủ đề không tồn tại hoặc không thuộc cùng môn học.');
      }

      const now = new Date().toISOString();
      const nextVersion = existing.current_version + 1;
      // Editing an already-published lesson NEVER overwrites published_* columns:
      // it creates a new working draft revision (status='draft', has_unpublished_changes=1).
      const hasUnpublished = existing.is_published === 1 ? 1 : 0;
      const nextStatus: KnowledgeStatus = 'draft';

      this.db
        .prepare(
          `UPDATE knowledge_lessons SET
            chapter_id = ?,
            lesson_key = ?,
            title = ?,
            summary = ?,
            importance = ?,
            source_note = ?,
            sort_order = ?,
            status = ?,
            content_md = ?,
            current_version = ?,
            has_unpublished_changes = ?,
            updated_at = ?
           WHERE id = ?`,
        )
        .run(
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
        );

      this.db
        .prepare(
          `INSERT INTO knowledge_lesson_versions (
            version_id, lesson_id, version_number, status, title, summary, importance,
            source_note, content_md, change_note, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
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
            (existing.is_published === 1
              ? 'Tạo bản nháp chỉnh sửa mới (giữ nguyên bản đang công khai)'
              : 'Cập nhật bản nháp'),
          now,
        );

      return this.getAdminKnowledgeLesson(id)!;
    });
  }

  changeKnowledgeLessonStatus(
    id: string,
    input: { status: KnowledgeStatus; changeNote?: string; unpublish?: boolean },
  ): AdminKnowledgeLesson | null {
    return this.withTransaction(() => {
      const existing = this.db
        .prepare('SELECT * FROM knowledge_lessons WHERE id = ?')
        .get(id) as unknown as KnowledgeLessonRow | undefined;
      if (!existing) return null;

      const now = new Date().toISOString();
      const nextVersion = existing.current_version + 1;

      if (input.status === 'published') {
        this.db
          .prepare(
            `UPDATE knowledge_lessons SET
              status = 'published',
              published_title = title,
              published_summary = summary,
              published_importance = importance,
              published_source_note = source_note,
              published_content_md = content_md,
              current_version = ?,
              published_version = ?,
              has_unpublished_changes = 0,
              is_published = 1,
              published_at = ?,
              updated_at = ?
             WHERE id = ?`,
          )
          .run(nextVersion, nextVersion, now, now, id);
      } else if (input.status === 'reviewed') {
        this.db
          .prepare(
            `UPDATE knowledge_lessons SET
              status = 'reviewed',
              current_version = ?,
              updated_at = ?
             WHERE id = ?`,
          )
          .run(nextVersion, now, id);
      } else {
        const nextIsPublished = input.unpublish ? 0 : existing.is_published;
        const nextHasUnpublished = nextIsPublished === 1 ? 1 : 0;
        this.db
          .prepare(
            `UPDATE knowledge_lessons SET
              status = 'draft',
              is_published = ?,
              has_unpublished_changes = ?,
              current_version = ?,
              updated_at = ?
             WHERE id = ?`,
          )
          .run(nextIsPublished, nextHasUnpublished, nextVersion, now, id);
      }

      const defaultNote =
        input.status === 'published'
          ? 'Đăng công khai phiên bản mới'
          : input.status === 'reviewed'
            ? 'Đánh dấu đã rà soát (Reviewed)'
            : input.unpublish
              ? 'Gỡ khỏi chế độ công khai về Bản nháp'
              : 'Chuyển trạng thái làm việc sang Bản nháp';

      this.db
        .prepare(
          `INSERT INTO knowledge_lesson_versions (
            version_id, lesson_id, version_number, status, title, summary, importance,
            source_note, content_md, change_note, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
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
        );

      return this.getAdminKnowledgeLesson(id)!;
    });
  }

  getKnowledgeLessonVersions(lessonId: string): KnowledgeLessonVersion[] {
    const rows = this.db
      .prepare(
        `SELECT * FROM knowledge_lesson_versions
         WHERE lesson_id = ?
         ORDER BY version_number DESC, created_at DESC`,
      )
      .all(lessonId) as unknown as KnowledgeVersionRow[];
    return rows.map(rowToKnowledgeVersion);
  }

  restoreKnowledgeLessonVersion(lessonId: string, versionId: string): AdminKnowledgeLesson | null {
    return this.withTransaction(() => {
      const existing = this.db
        .prepare('SELECT * FROM knowledge_lessons WHERE id = ?')
        .get(lessonId) as unknown as KnowledgeLessonRow | undefined;
      if (!existing) return null;

      const target = this.db
        .prepare('SELECT * FROM knowledge_lesson_versions WHERE version_id = ? AND lesson_id = ?')
        .get(versionId, lessonId) as unknown as KnowledgeVersionRow | undefined;
      if (!target) return null;

      const now = new Date().toISOString();
      const nextVersion = existing.current_version + 1;
      const hasUnpublished = existing.is_published === 1 ? 1 : 0;

      // Restore safely into working draft (does not overwrite live published copy until published)
      this.db
        .prepare(
          `UPDATE knowledge_lessons SET
            title = ?,
            summary = ?,
            importance = ?,
            source_note = ?,
            content_md = ?,
            status = 'draft',
            current_version = ?,
            has_unpublished_changes = ?,
            updated_at = ?
           WHERE id = ?`,
        )
        .run(
          target.title,
          target.summary,
          target.importance,
          target.source_note,
          target.content_md,
          nextVersion,
          hasUnpublished,
          now,
          lessonId,
        );

      this.db
        .prepare(
          `INSERT INTO knowledge_lesson_versions (
            version_id, lesson_id, version_number, status, title, summary, importance,
            source_note, content_md, change_note, created_at
          ) VALUES (?, ?, ?, 'draft', ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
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
        );

      return this.getAdminKnowledgeLesson(lessonId)!;
    });
  }

  reorderKnowledgeLessons(
    items: Array<{ id: string; sortOrder: number; chapterId?: string }>,
  ): void {
    const now = new Date().toISOString();
    this.withTransaction(() => {
      const stmtWithChapter = this.db.prepare(
        'UPDATE knowledge_lessons SET sort_order = ?, chapter_id = ?, updated_at = ? WHERE id = ?',
      );
      const stmtOnlyOrder = this.db.prepare(
        'UPDATE knowledge_lessons SET sort_order = ?, updated_at = ? WHERE id = ?',
      );
      for (const item of items) {
        if (item.chapterId) {
          stmtWithChapter.run(item.sortOrder, item.chapterId, now, item.id);
        } else {
          stmtOnlyOrder.run(item.sortOrder, now, item.id);
        }
      }
    });
  }

  deleteKnowledgeLesson(id: string): boolean {
    return this.withTransaction(() => {
      const res = this.db.prepare('DELETE FROM knowledge_lessons WHERE id = ?').run(id);
      return Number(res.changes) > 0;
    });
  }

  // ==================== STUDENT FEEDBACK ====================
  private rowToFeedback(row: FeedbackRow): FeedbackItem {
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
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  countRecentFeedbackByPlayer(playerId: string, sinceIso: string): number {
    const row = this.db
      .prepare(
        'SELECT COUNT(*) AS total FROM student_feedback WHERE player_id = ? AND created_at >= ?',
      )
      .get(playerId, sinceIso) as { total: number } | undefined;
    return Number(row?.total ?? 0);
  }

  createFeedback(input: {
    playerId: string;
    senderName: string;
    category: FeedbackCategory;
    subject: FeedbackSubject;
    title: string;
    content: string;
    driveUrl: string | null;
  }): FeedbackItem {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    this.db
      .prepare(
        `INSERT INTO student_feedback (
          id, player_id, sender_name, category, subject, title, content, drive_url, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
      )
      .run(
        id,
        input.playerId,
        input.senderName,
        input.category,
        input.subject,
        input.title,
        input.content,
        input.driveUrl,
        now,
        now,
      );
    return {
      id,
      playerId: input.playerId,
      senderName: input.senderName,
      category: input.category,
      subject: input.subject,
      title: input.title,
      content: input.content,
      driveUrl: input.driveUrl,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    };
  }

  getFeedbackStats(): AdminFeedbackStats {
    const row = this.db
      .prepare(
        `SELECT
          COUNT(*) AS total,
          SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) AS new_count,
          SUM(CASE WHEN status = 'reviewing' THEN 1 ELSE 0 END) AS reviewing_count,
          SUM(CASE WHEN status = 'accepted' THEN 1 ELSE 0 END) AS accepted_count,
          SUM(CASE WHEN status = 'resolved' THEN 1 ELSE 0 END) AS resolved_count,
          SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) AS rejected_count
         FROM student_feedback`,
      )
      .get() as
      | {
          total: number;
          new_count: number | null;
          reviewing_count: number | null;
          accepted_count: number | null;
          resolved_count: number | null;
          rejected_count: number | null;
        }
      | undefined;
    return {
      total: Number(row?.total ?? 0),
      newCount: Number(row?.new_count ?? 0),
      reviewingCount: Number(row?.reviewing_count ?? 0),
      acceptedCount: Number(row?.accepted_count ?? 0),
      resolvedCount: Number(row?.resolved_count ?? 0),
      rejectedCount: Number(row?.rejected_count ?? 0),
    };
  }

  listAdminFeedback(
    filter: {
      subject?: FeedbackSubject | 'all';
      category?: FeedbackCategory | 'all';
      status?: FeedbackStatus | 'all';
      search?: string;
      limit?: number;
    } = {},
  ): AdminFeedbackListResponse {
    const clauses: string[] = [];
    const params: Array<string | number> = [];

    if (filter.subject && filter.subject !== 'all') {
      clauses.push('subject = ?');
      params.push(filter.subject);
    }
    if (filter.category && filter.category !== 'all') {
      clauses.push('category = ?');
      params.push(filter.category);
    }
    if (filter.status && filter.status !== 'all') {
      clauses.push('status = ?');
      params.push(filter.status);
    }

    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    const limit = Math.min(Math.max(filter.limit ?? 300, 1), 1000);
    const rawRows = this.db
      .prepare(
        `SELECT id, player_id, sender_name, category, subject, title, content, drive_url, status, created_at, updated_at
         FROM student_feedback
         ${whereSql}
         ORDER BY created_at DESC`,
      )
      .all(...params) as unknown as FeedbackRow[];

    let items = rawRows.map((r) => this.rowToFeedback(r));
    const q = filter.search?.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (item) =>
          item.senderName.toLowerCase().includes(q) || item.title.toLowerCase().includes(q),
      );
    }

    return {
      items: items.slice(0, limit),
      stats: this.getFeedbackStats(),
    };
  }

  getFeedbackById(id: string): FeedbackItem | null {
    const row = this.db
      .prepare(
        `SELECT id, player_id, sender_name, category, subject, title, content, drive_url, status, created_at, updated_at
         FROM student_feedback
         WHERE id = ?`,
      )
      .get(id) as unknown as FeedbackRow | undefined;
    return row ? this.rowToFeedback(row) : null;
  }

  updateFeedbackStatus(id: string, status: FeedbackStatus): FeedbackItem | null {
    const now = new Date().toISOString();
    const res = this.db
      .prepare('UPDATE student_feedback SET status = ?, updated_at = ? WHERE id = ?')
      .run(status, now, id);
    if (Number(res.changes) === 0) return null;
    return this.getFeedbackById(id);
  }

  deleteFeedback(id: string): boolean {
    const res = this.db.prepare('DELETE FROM student_feedback WHERE id = ?').run(id);
    return Number(res.changes) > 0;
  }

  // ==================== NOTIFICATIONS & SUBJECT ACTIVITY ====================
  private rowToAdminNotification(row: AdminNotificationRow): AdminNotificationItem {
    return {
      id: row.id,
      title: row.title,
      content: row.content,
      priority: row.priority as NotificationPriority,
      target: row.target as NotificationTarget,
      status: row.status as NotificationStatus,
      isPinned: Boolean(row.is_pinned),
      readCount: Number(row.read_count ?? 0),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      publishedAt: row.published_at ?? null,
    };
  }

  private rowToStudentNotification(row: StudentNotificationRow): StudentNotificationItem {
    const publishedAt = row.published_at ?? row.created_at;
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
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      isRead: Boolean(row.read_at),
      readAt: row.read_at ?? null,
    };
  }

  recordPlayerSubjectActivity(playerId: string, subject: SubjectId): void {
    const cacheKey = `${playerId}:${subject}`;
    if (this.subjectActivityCache.has(cacheKey)) {
      return;
    }
    if (this.subjectActivityCache.size >= 5000) {
      this.subjectActivityCache.clear();
    }
    this.db
      .prepare(
        `INSERT OR IGNORE INTO player_subject_activity (player_id, subject, last_active_at)
         VALUES (?, ?, ?)`,
      )
      .run(playerId, subject, new Date().toISOString());
    this.subjectActivityCache.add(cacheKey);
  }

  getPlayerEligibleNotificationTargets(playerId: string): NotificationTarget[] {
    const rows = this.db
      .prepare(
        `SELECT subject FROM player_subject_activity WHERE player_id = ?
         UNION
         SELECT subject FROM attempts WHERE player_id = ?
         UNION
         SELECT kl.subject
         FROM player_lesson_progress plp
         JOIN knowledge_lessons kl ON kl.id = plp.lesson_id
         WHERE plp.player_id = ?
         UNION
         SELECT ce.subject
         FROM player_essay_progress pep
         JOIN chemistry_essays ce ON ce.id = pep.essay_id
         WHERE pep.player_id = ?
         UNION
         SELECT subject
         FROM student_feedback
         WHERE player_id = ? AND subject IN ('lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12')`,
      )
      .all(playerId, playerId, playerId, playerId, playerId) as Array<{ subject: string }>;

    const targets: NotificationTarget[] = ['all'];
    for (const row of rows) {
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

  getStudentUnreadNotificationCount(playerId: string): number {
    const eligibleTargets = this.getPlayerEligibleNotificationTargets(playerId);
    const placeholders = eligibleTargets.map(() => '?').join(', ');
    const row = this.db
      .prepare(
        `SELECT COUNT(*) AS total
         FROM notifications n
         WHERE n.status = 'published'
           AND n.target IN (${placeholders})
           AND NOT EXISTS (
             SELECT 1 FROM notification_reads r
             WHERE r.notification_id = n.id AND r.player_id = ?
           )`,
      )
      .get(...eligibleTargets, playerId) as { total: number } | undefined;
    return Number(row?.total ?? 0);
  }

  listStudentNotifications(playerId: string, limit = 50): StudentNotificationsResponse {
    const eligibleTargets = this.getPlayerEligibleNotificationTargets(playerId);
    const placeholders = eligibleTargets.map(() => '?').join(', ');
    const clampedLimit = Math.min(Math.max(limit, 1), 100);
    const rows = this.db
      .prepare(
        `SELECT n.id, n.title, n.content, n.priority, n.target, n.status, n.is_pinned,
                n.created_at, n.updated_at, n.published_at, r.read_at
         FROM notifications n
         LEFT JOIN notification_reads r
           ON r.notification_id = n.id AND r.player_id = ?
         WHERE n.status = 'published'
           AND n.target IN (${placeholders})
         ORDER BY n.is_pinned DESC, COALESCE(n.published_at, n.created_at) DESC, n.created_at DESC
         LIMIT ?`,
      )
      .all(playerId, ...eligibleTargets, clampedLimit) as unknown as StudentNotificationRow[];

    return {
      items: rows.map((r) => this.rowToStudentNotification(r)),
      unreadCount: this.getStudentUnreadNotificationCount(playerId),
    };
  }

  getStudentNotificationDetail(
    playerId: string,
    notificationId: string,
  ): StudentNotificationItem | null {
    const eligibleTargets = this.getPlayerEligibleNotificationTargets(playerId);
    const placeholders = eligibleTargets.map(() => '?').join(', ');
    const row = this.db
      .prepare(
        `SELECT n.id, n.title, n.content, n.priority, n.target, n.status, n.is_pinned,
                n.created_at, n.updated_at, n.published_at, r.read_at
         FROM notifications n
         LEFT JOIN notification_reads r
           ON r.notification_id = n.id AND r.player_id = ?
         WHERE n.id = ?
           AND n.status = 'published'
           AND n.target IN (${placeholders})`,
      )
      .get(playerId, notificationId, ...eligibleTargets) as unknown as
      | StudentNotificationRow
      | undefined;
    return row ? this.rowToStudentNotification(row) : null;
  }

  markNotificationRead(
    playerId: string,
    notificationId: string,
  ): { ok: true; readAt: string; unreadCount: number } | { ok: false } {
    const eligibleTargets = this.getPlayerEligibleNotificationTargets(playerId);
    const placeholders = eligibleTargets.map(() => '?').join(', ');
    const existing = this.db
      .prepare(
        `SELECT id FROM notifications
         WHERE id = ? AND status = 'published' AND target IN (${placeholders})`,
      )
      .get(notificationId, ...eligibleTargets) as { id: string } | undefined;
    if (!existing) {
      return { ok: false };
    }
    const now = new Date().toISOString();
    this.db
      .prepare(
        `INSERT OR IGNORE INTO notification_reads (id, notification_id, player_id, read_at)
         VALUES (?, ?, ?, ?)`,
      )
      .run(crypto.randomUUID(), notificationId, playerId, now);
    const row = this.db
      .prepare(
        'SELECT read_at FROM notification_reads WHERE notification_id = ? AND player_id = ?',
      )
      .get(notificationId, playerId) as { read_at: string } | undefined;
    return {
      ok: true,
      readAt: row?.read_at ?? now,
      unreadCount: this.getStudentUnreadNotificationCount(playerId),
    };
  }

  markAllNotificationsRead(playerId: string): { markedCount: number; unreadCount: number } {
    const eligibleTargets = this.getPlayerEligibleNotificationTargets(playerId);
    const placeholders = eligibleTargets.map(() => '?').join(', ');
    const unreadRows = this.db
      .prepare(
        `SELECT n.id
         FROM notifications n
         WHERE n.status = 'published'
           AND n.target IN (${placeholders})
           AND NOT EXISTS (
             SELECT 1 FROM notification_reads r
             WHERE r.notification_id = n.id AND r.player_id = ?
           )`,
      )
      .all(...eligibleTargets, playerId) as Array<{ id: string }>;

    const now = new Date().toISOString();
    let markedCount = 0;
    if (unreadRows.length > 0) {
      markedCount = this.withTransaction(() => {
        const stmt = this.db.prepare(
          `INSERT OR IGNORE INTO notification_reads (id, notification_id, player_id, read_at)
           VALUES (?, ?, ?, ?)`,
        );
        let count = 0;
        for (const row of unreadRows) {
          const res = stmt.run(crypto.randomUUID(), row.id, playerId, now);
          count += Number(res.changes);
        }
        return count;
      });
    }

    return {
      markedCount,
      unreadCount: this.getStudentUnreadNotificationCount(playerId),
    };
  }

  getAdminNotificationStats(): AdminNotificationStats {
    const row = this.db
      .prepare(
        `SELECT
          COUNT(*) AS total,
          SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END) AS published_count,
          SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) AS draft_count,
          SUM(CASE WHEN is_pinned = 1 THEN 1 ELSE 0 END) AS pinned_count
         FROM notifications`,
      )
      .get() as
      | {
          total: number;
          published_count: number | null;
          draft_count: number | null;
          pinned_count: number | null;
        }
      | undefined;
    const readsRow = this.db
      .prepare('SELECT COUNT(*) AS total_reads FROM notification_reads')
      .get() as { total_reads: number } | undefined;
    return {
      total: Number(row?.total ?? 0),
      publishedCount: Number(row?.published_count ?? 0),
      draftCount: Number(row?.draft_count ?? 0),
      pinnedCount: Number(row?.pinned_count ?? 0),
      totalReads: Number(readsRow?.total_reads ?? 0),
    };
  }

  listAdminNotifications(
    filter: {
      search?: string;
      priority?: NotificationPriority | 'all';
      status?: NotificationStatus | 'all';
      target?: NotificationTarget | 'all';
      limit?: number;
    } = {},
  ): AdminNotificationsListResponse {
    const clauses: string[] = [];
    const params: Array<string | number> = [];

    if (filter.priority && filter.priority !== 'all') {
      clauses.push('n.priority = ?');
      params.push(filter.priority);
    }
    if (filter.status && filter.status !== 'all') {
      clauses.push('n.status = ?');
      params.push(filter.status);
    }
    if (filter.target && filter.target !== 'all') {
      clauses.push('n.target = ?');
      params.push(filter.target);
    }

    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    const limit = Math.min(Math.max(filter.limit ?? 200, 1), 500);
    const rawRows = this.db
      .prepare(
        `SELECT n.id, n.title, n.content, n.priority, n.target, n.status, n.is_pinned,
                n.created_at, n.updated_at, n.published_at,
                COUNT(r.id) AS read_count
         FROM notifications n
         LEFT JOIN notification_reads r ON r.notification_id = n.id
         ${whereSql}
         GROUP BY n.id
         ORDER BY n.is_pinned DESC, n.created_at DESC`,
      )
      .all(...params) as unknown as AdminNotificationRow[];

    let items = rawRows.map((r) => this.rowToAdminNotification(r));
    const q = filter.search?.trim().toLowerCase();
    if (q) {
      items = items.filter((item) => item.title.toLowerCase().includes(q));
    }

    return {
      items: items.slice(0, limit),
      stats: this.getAdminNotificationStats(),
    };
  }

  getAdminNotificationById(id: string): AdminNotificationItem | null {
    const row = this.db
      .prepare(
        `SELECT n.id, n.title, n.content, n.priority, n.target, n.status, n.is_pinned,
                n.created_at, n.updated_at, n.published_at,
                COUNT(r.id) AS read_count
         FROM notifications n
         LEFT JOIN notification_reads r ON r.notification_id = n.id
         WHERE n.id = ?
         GROUP BY n.id`,
      )
      .get(id) as unknown as AdminNotificationRow | undefined;
    return row ? this.rowToAdminNotification(row) : null;
  }

  createNotification(input: {
    title: string;
    content: string;
    priority: NotificationPriority;
    target: NotificationTarget;
    status: NotificationStatus;
    isPinned: boolean;
  }): AdminNotificationItem {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const publishedAt = input.status === 'published' ? now : null;
    this.db
      .prepare(
        `INSERT INTO notifications (
          id, title, content, priority, target, status, is_pinned, created_at, updated_at, published_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        input.title,
        input.content,
        input.priority,
        input.target,
        input.status,
        input.isPinned ? 1 : 0,
        now,
        now,
        publishedAt,
      );
    return {
      id,
      title: input.title,
      content: input.content,
      priority: input.priority,
      target: input.target,
      status: input.status,
      isPinned: input.isPinned,
      readCount: 0,
      createdAt: now,
      updatedAt: now,
      publishedAt,
    };
  }

  updateNotification(
    id: string,
    input: {
      title: string;
      content: string;
      priority: NotificationPriority;
      target: NotificationTarget;
      status: NotificationStatus;
      isPinned: boolean;
    },
  ): AdminNotificationItem | null {
    const existing = this.getAdminNotificationById(id);
    if (!existing) return null;
    const now = new Date().toISOString();
    const publishedAt =
      input.status === 'published' ? (existing.publishedAt ?? now) : null;
    this.db
      .prepare(
        `UPDATE notifications
         SET title = ?, content = ?, priority = ?, target = ?, status = ?, is_pinned = ?,
             updated_at = ?, published_at = ?
         WHERE id = ?`,
      )
      .run(
        input.title,
        input.content,
        input.priority,
        input.target,
        input.status,
        input.isPinned ? 1 : 0,
        now,
        publishedAt,
        id,
      );
    return this.getAdminNotificationById(id);
  }

  setNotificationPinned(id: string, isPinned: boolean): AdminNotificationItem | null {
    const now = new Date().toISOString();
    const res = this.db
      .prepare('UPDATE notifications SET is_pinned = ?, updated_at = ? WHERE id = ?')
      .run(isPinned ? 1 : 0, now, id);
    if (Number(res.changes) === 0) return null;
    return this.getAdminNotificationById(id);
  }

  deleteNotification(id: string): boolean {
    const res = this.db.prepare('DELETE FROM notifications WHERE id = ?').run(id);
    return Number(res.changes) > 0;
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
      sortOrder: row.sort_order,
      status: row.status as EssayStatus,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  getEssayCounts(): SubjectCounts {
    const rows = this.db
      .prepare(
        `SELECT subject, COUNT(*) as total FROM chemistry_essays
         WHERE status = 'published'
         GROUP BY subject`,
      )
      .all() as Array<{ subject: string; total: number }>;
    const counts: SubjectCounts = {
      'lich-su-12': 0,
      'dia-ly-12': 0,
      'hoa-hoc-12': 0,
      'sinh-hoc-12': 0,
    };
    for (const r of rows) {
      if (
        r.subject === 'lich-su-12' ||
        r.subject === 'dia-ly-12' ||
        r.subject === 'hoa-hoc-12' ||
        r.subject === 'sinh-hoc-12'
      ) {
        counts[r.subject] = r.total;
      }
    }
    return counts;
  }

  listStudentEssays(
    playerId: string | null,
    filter: { subject?: SubjectId; lesson?: LessonId | 'all' } = {},
  ): ChemistryEssaySummary[] {
    const subject: SubjectId = filter.subject === 'sinh-hoc-12' ? 'sinh-hoc-12' : 'hoa-hoc-12';
    const clauses = ["status = 'published'", 'subject = ?'];
    const params: string[] = [subject];
    if (filter.lesson && filter.lesson !== 'all') {
      clauses.push('lesson = ?');
      params.push(filter.lesson);
    }
    const rows = this.db
      .prepare(
        `SELECT * FROM chemistry_essays
         WHERE ${clauses.join(' AND ')}
         ORDER BY sort_order ASC, id ASC`,
      )
      .all(...params) as unknown as ChemistryEssayRow[];

    const progMap = new Map<string, PlayerEssayProgressRow>();
    if (playerId) {
      const progRows = this.db
        .prepare(
          `SELECT p.* FROM player_essay_progress p
           JOIN chemistry_essays e ON e.id = p.essay_id
           WHERE p.player_id = ? AND e.subject = ?`,
        )
        .all(playerId, subject) as unknown as PlayerEssayProgressRow[];
      for (const p of progRows) progMap.set(p.essay_id, p);
    }

    return rows.map((row) => {
      const steps = JSON.parse(row.steps_json) as EssayStep[];
      const prog = progMap.get(row.id);
      return {
        id: row.id,
        subject: normalizeSubjectId(row.subject),
        lesson: row.lesson as LessonId,
        examRef: row.exam_ref,
        title: row.title,
        difficulty: row.difficulty as DifficultyLevel,
        sortOrder: row.sort_order,
        totalSteps: steps.length,
        completedSteps: prog ? prog.completed_steps : 0,
        isCompleted: prog ? prog.is_completed === 1 : false,
        revealedSolution: prog ? prog.revealed_solution === 1 : false,
      };
    });
  }

  getStudentEssayDetail(essayId: string, playerId: string | null): ChemistryEssayDetail | null {
    const row = this.db
      .prepare(
        "SELECT * FROM chemistry_essays WHERE id = ? AND subject IN ('hoa-hoc-12', 'sinh-hoc-12') AND status = 'published'",
      )
      .get(essayId) as unknown as ChemistryEssayRow | undefined;
    if (!row) return null;

    const essay = this.rowToAdminEssay(row);
    const prog = playerId
      ? (this.db
          .prepare('SELECT * FROM player_essay_progress WHERE player_id = ? AND essay_id = ?')
          .get(playerId, essayId) as unknown as PlayerEssayProgressRow | undefined)
      : undefined;

    const ordered = this.db
      .prepare(
        `SELECT id, title FROM chemistry_essays
         WHERE subject = ? AND status = 'published'
         ORDER BY sort_order ASC, id ASC`,
      )
      .all(essay.subject) as Array<{ id: string; title: string }>;
    const idx = ordered.findIndex((item) => item.id === essay.id);
    const prevEssay = idx > 0 ? ordered[idx - 1] : null;
    const nextEssay = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : null;

    const revealedSolution = prog ? prog.revealed_solution === 1 : false;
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
      completedSteps: prog ? prog.completed_steps : 0,
      isCompleted: prog ? prog.is_completed === 1 : false,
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

  checkEssayStep(
    essayId: string,
    playerId: string,
    stepId: string,
    rawAnswer: unknown,
  ):
    | {
        status: 'ok';
        result: EssayStepCheckResult;
        completedSteps: number;
        totalSteps: number;
        isCompleted: boolean;
      }
    | { status: 'not_found' | 'step_not_found' | 'invalid_answer' } {
    const row = this.db
      .prepare(
        "SELECT * FROM chemistry_essays WHERE id = ? AND subject IN ('hoa-hoc-12', 'sinh-hoc-12') AND status = 'published'",
      )
      .get(essayId) as unknown as ChemistryEssayRow | undefined;
    if (!row) return { status: 'not_found' };

    const essay = this.rowToAdminEssay(row);
    const step = essay.steps.find((s) => s.id === stepId);
    if (!step) return { status: 'step_not_found' };

    const result = sanitizeAndGradeEssayStep(step, rawAnswer);
    if (!result) return { status: 'invalid_answer' };

    const existing = this.db
      .prepare('SELECT * FROM player_essay_progress WHERE player_id = ? AND essay_id = ?')
      .get(playerId, essayId) as unknown as PlayerEssayProgressRow | undefined;

    const stepAnswers: Record<string, EssayStepAnswer> = existing
      ? JSON.parse(existing.step_answers_json)
      : {};
    const stepResults: Record<string, EssayStepCheckResult> = existing
      ? JSON.parse(existing.step_results_json)
      : {};
    const revealedSolution =
      step.type === 'self_check' ? 1 : existing ? existing.revealed_solution : 0;

    stepAnswers[stepId] = result.userAnswer;
    stepResults[stepId] = result;

    const totalSteps = essay.steps.length;
    const completedSteps = essay.steps.filter((s) => stepResults[s.id]?.isCorrect).length;
    const isCompleted = completedSteps >= totalSteps && totalSteps > 0;
    const now = new Date().toISOString();

    this.db
      .prepare(
        `INSERT INTO player_essay_progress (
          player_id, essay_id, step_answers_json, step_results_json,
          completed_steps, total_steps, is_completed, revealed_solution, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(player_id, essay_id) DO UPDATE SET
          step_answers_json = excluded.step_answers_json,
          step_results_json = excluded.step_results_json,
          completed_steps = excluded.completed_steps,
          total_steps = excluded.total_steps,
          is_completed = excluded.is_completed,
          revealed_solution = excluded.revealed_solution,
          updated_at = excluded.updated_at`,
      )
      .run(
        playerId,
        essayId,
        JSON.stringify(stepAnswers),
        JSON.stringify(stepResults),
        completedSteps,
        totalSteps,
        isCompleted ? 1 : 0,
        revealedSolution,
        now,
      );

    return {
      status: 'ok',
      result,
      completedSteps,
      totalSteps,
      isCompleted,
    };
  }

  revealEssaySolution(
    essayId: string,
    playerId: string,
  ): {
    fullSolutionMd: string;
    stepSolutions: Record<string, { displayAnswer: string; explanationMd: string }>;
  } | null {
    const row = this.db
      .prepare(
        "SELECT * FROM chemistry_essays WHERE id = ? AND subject IN ('hoa-hoc-12', 'sinh-hoc-12') AND status = 'published'",
      )
      .get(essayId) as unknown as ChemistryEssayRow | undefined;
    if (!row) return null;

    const essay = this.rowToAdminEssay(row);
    const existing = this.db
      .prepare('SELECT * FROM player_essay_progress WHERE player_id = ? AND essay_id = ?')
      .get(playerId, essayId) as unknown as PlayerEssayProgressRow | undefined;

    const now = new Date().toISOString();
    this.db
      .prepare(
        `INSERT INTO player_essay_progress (
          player_id, essay_id, step_answers_json, step_results_json,
          completed_steps, total_steps, is_completed, revealed_solution, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
        ON CONFLICT(player_id, essay_id) DO UPDATE SET
          revealed_solution = 1,
          updated_at = excluded.updated_at`,
      )
      .run(
        playerId,
        essayId,
        existing?.step_answers_json ?? '{}',
        existing?.step_results_json ?? '{}',
        existing?.completed_steps ?? 0,
        essay.steps.length,
        existing?.is_completed ?? 0,
        now,
      );

    const stepSolutions: Record<string, { displayAnswer: string; explanationMd: string }> = {};
    for (const s of essay.steps) {
      stepSolutions[s.id] = { displayAnswer: s.displayAnswer, explanationMd: s.explanationMd };
    }
    return { fullSolutionMd: essay.fullSolutionMd, stepSolutions };
  }

  resetEssayProgress(essayId: string, playerId: string): boolean {
    const res = this.db
      .prepare(
        `DELETE FROM player_essay_progress
         WHERE player_id = ?
           AND essay_id = ?
           AND essay_id IN (SELECT id FROM chemistry_essays WHERE subject IN ('hoa-hoc-12', 'sinh-hoc-12'))`,
      )
      .run(playerId, essayId);
    return Number(res.changes) > 0;
  }

  listAdminEssays(
    filter: {
      subject?: SubjectId | 'all';
      lesson?: LessonId | 'all';
      status?: EssayStatus | 'all';
      search?: string;
    } = {},
  ): AdminChemistryEssay[] {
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
      clauses.push('lesson = ?');
      params.push(filter.lesson);
    }
    if (filter.status && filter.status !== 'all') {
      clauses.push('status = ?');
      params.push(filter.status);
    }
    if (filter.search && filter.search.trim().length > 0) {
      const term = `%${filter.search.trim().toLowerCase()}%`;
      clauses.push(
        '(LOWER(id) LIKE ? OR LOWER(title) LIKE ? OR LOWER(exam_ref) LIKE ? OR LOWER(problem_md) LIKE ?)',
      );
      params.push(term, term, term, term);
    }
    const rows = this.db
      .prepare(
        `SELECT * FROM chemistry_essays
         WHERE ${clauses.join(' AND ')}
         ORDER BY sort_order ASC, id ASC`,
      )
      .all(...params) as unknown as ChemistryEssayRow[];
    return rows.map((r) => this.rowToAdminEssay(r));
  }

  getAdminEssayById(id: string): AdminChemistryEssay | null {
    const row = this.db
      .prepare(
        "SELECT * FROM chemistry_essays WHERE id = ? AND subject IN ('hoa-hoc-12', 'sinh-hoc-12')",
      )
      .get(id) as unknown as ChemistryEssayRow | undefined;
    return row ? this.rowToAdminEssay(row) : null;
  }

  upsertAdminEssay(essay: AdminChemistryEssay): AdminChemistryEssay {
    if (essay.subject !== 'hoa-hoc-12' && essay.subject !== 'sinh-hoc-12') {
      throw new Error(
        `upsertAdminEssay only allows hoa-hoc-12 or sinh-hoc-12, received ${essay.subject}`,
      );
    }
    this.db
      .prepare(
        `INSERT INTO chemistry_essays (
          id, subject, lesson, exam_ref, title, problem_md, media_json, steps_json,
          full_solution_md, difficulty, sort_order, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          lesson = excluded.lesson,
          exam_ref = excluded.exam_ref,
          title = excluded.title,
          problem_md = excluded.problem_md,
          media_json = excluded.media_json,
          steps_json = excluded.steps_json,
          full_solution_md = excluded.full_solution_md,
          difficulty = excluded.difficulty,
          sort_order = excluded.sort_order,
          status = excluded.status,
          updated_at = excluded.updated_at
        WHERE chemistry_essays.subject = excluded.subject`,
      )
      .run(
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
      );
    const saved = this.getAdminEssayById(essay.id);
    if (!saved || saved.subject !== essay.subject) {
      throw new Error(`ID "${essay.id}" belongs to another subject and cannot be overwritten.`);
    }
    return saved;
  }

  deleteAdminEssay(id: string): boolean {
    const res = this.db
      .prepare(
        "DELETE FROM chemistry_essays WHERE id = ? AND subject IN ('hoa-hoc-12', 'sinh-hoc-12')",
      )
      .run(id);
    return Number(res.changes) > 0;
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
      sortOrder: row.sort_order,
      status: row.status as EssayStatus,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  private getHistoryProgressMap(playerId: string): Map<string, StoredHistoryRecallProgress> {
    const rows = this.db
      .prepare(
        `SELECT p.* FROM player_essay_progress p
         JOIN chemistry_essays e ON e.id = p.essay_id
         WHERE p.player_id = ? AND e.subject = 'lich-su-12'`,
      )
      .all(playerId) as unknown as PlayerEssayProgressRow[];
    const map = new Map<string, StoredHistoryRecallProgress>();
    for (const r of rows) {
      map.set(r.essay_id, parseStoredHistoryRecallProgress(r.step_answers_json));
    }
    return map;
  }

  private listPublishedHistoryEssaysInternal(): AdminHistoryEssay[] {
    const rows = this.db
      .prepare(
        `SELECT * FROM chemistry_essays
         WHERE subject = 'lich-su-12' AND status = 'published'
         ORDER BY sort_order ASC, id ASC`,
      )
      .all() as unknown as ChemistryEssayRow[];
    return rows.map((r) => this.rowToAdminHistoryEssay(r));
  }

  getStudentHistoryEssayStudy(playerId: string): {
    essays: StudentHistoryEssayStudy[];
    mistakeSummary: HistoryRecallMistakeSummary;
  } {
    const published = this.listPublishedHistoryEssaysInternal();
    const progressMap = this.getHistoryProgressMap(playerId);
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

  getStudentHistoryRecallPractice(
    playerId: string,
    mode: HistoryRecallMode,
    questionNumber?: HistoryQuestionNumber,
    useRephrased = false,
  ): {
    mode: HistoryRecallMode;
    groups: ClientHistoryRecallGroup[];
    mistakeSummary: HistoryRecallMistakeSummary;
  } {
    const published = this.listPublishedHistoryEssaysInternal();
    const progressMap = this.getHistoryProgressMap(playerId);
    return {
      mode,
      groups: buildClientRecallGroups(published, progressMap, mode, questionNumber, useRephrased),
      mistakeSummary: buildMistakeSummary(published, progressMap),
    };
  }

  gradeStudentHistoryRecall(
    playerId: string,
    mode: HistoryRecallMode,
    submissions: Array<{ essayId: string; groupId: string; selectedIds: string[] }>,
    useRephrasedOverride?: boolean,
  ):
    | { status: 'ok'; data: HistoryRecallGradeResponse }
    | { status: 'not_found' | 'disabled' | 'invalid_group' | 'invalid_option' } {
    const published = this.listPublishedHistoryEssaysInternal();
    if (published.length === 0) return { status: 'not_found' };

    const essayMap = new Map(published.map((e) => [e.id, e]));
    const progressMap = this.getHistoryProgressMap(playerId);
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

    this.withTransaction(() => {
      for (const essayId of touchedEssayIds) {
        const essay = essayMap.get(essayId)!;
        const prog = progressMap.get(essayId)!;
        const completedSteps = prog.masteredGroupIds.length;
        const totalSteps = essay.recallGroups.length;
        const isCompleted = completedSteps >= totalSteps && totalSteps > 0 ? 1 : 0;
        this.db
          .prepare(
            `INSERT INTO player_essay_progress (
              player_id, essay_id, step_answers_json, step_results_json,
              completed_steps, total_steps, is_completed, revealed_solution, updated_at
            ) VALUES (?, ?, ?, '{}', ?, ?, ?, 0, ?)
            ON CONFLICT(player_id, essay_id) DO UPDATE SET
              step_answers_json = excluded.step_answers_json,
              completed_steps = excluded.completed_steps,
              total_steps = excluded.total_steps,
              is_completed = excluded.is_completed,
              updated_at = excluded.updated_at`,
          )
          .run(
            playerId,
            essayId,
            JSON.stringify(prog),
            completedSteps,
            totalSteps,
            isCompleted,
            nowIso,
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

  resetStudentHistoryRecallProgress(playerId: string): boolean {
    const res = this.db
      .prepare(
        `DELETE FROM player_essay_progress
         WHERE player_id = ?
           AND essay_id IN (SELECT id FROM chemistry_essays WHERE subject = 'lich-su-12')`,
      )
      .run(playerId);
    return Number(res.changes) > 0;
  }

  listAdminHistoryEssays(): AdminHistoryEssay[] {
    const rows = this.db
      .prepare(
        `SELECT * FROM chemistry_essays
         WHERE subject = 'lich-su-12'
         ORDER BY sort_order ASC, id ASC`,
      )
      .all() as unknown as ChemistryEssayRow[];
    return rows.map((r) => this.rowToAdminHistoryEssay(r));
  }

  getAdminHistoryEssay(id: string): AdminHistoryEssay | null {
    const row = this.db
      .prepare("SELECT * FROM chemistry_essays WHERE id = ? AND subject = 'lich-su-12'")
      .get(id) as unknown as ChemistryEssayRow | undefined;
    return row ? this.rowToAdminHistoryEssay(row) : null;
  }

  private insertHistoryEssayIfMissing(essay: AdminHistoryEssay): void {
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
    this.db
      .prepare(
        `INSERT INTO chemistry_essays (
          id, subject, lesson, exam_ref, title, problem_md, media_json, steps_json,
          full_solution_md, difficulty, sort_order, status, created_at, updated_at
        ) VALUES (?, 'lich-su-12', ?, ?, ?, ?, ?, ?, ?, 'thong_hieu', ?, ?, ?, ?)
        ON CONFLICT(id) DO NOTHING`,
      )
      .run(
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
      );
  }

  upsertAdminHistoryEssay(essay: AdminHistoryEssay): AdminHistoryEssay {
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
    this.db
      .prepare(
        `INSERT INTO chemistry_essays (
          id, subject, lesson, exam_ref, title, problem_md, media_json, steps_json,
          full_solution_md, difficulty, sort_order, status, created_at, updated_at
        ) VALUES (?, 'lich-su-12', ?, ?, ?, ?, ?, ?, ?, 'thong_hieu', ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          lesson = excluded.lesson,
          exam_ref = excluded.exam_ref,
          title = excluded.title,
          problem_md = excluded.problem_md,
          media_json = excluded.media_json,
          steps_json = excluded.steps_json,
          full_solution_md = excluded.full_solution_md,
          sort_order = excluded.sort_order,
          status = excluded.status,
          updated_at = excluded.updated_at
        WHERE chemistry_essays.subject = 'lich-su-12'`,
      )
      .run(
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
      );
    const saved = this.getAdminHistoryEssay(essay.id);
    if (!saved) {
      throw new Error(`ID "${essay.id}" belongs to another subject and cannot be overwritten.`);
    }
    return saved;
  }
}
