export type SubjectId = 'lich-su-12' | 'dia-ly-12';

export type HistoryLessonId =
  | 'bai-4'
  | 'bai-5'
  | 'bai-6'
  | 'bai-7'
  | 'bai-8'
  | 'bai-9'
  | 'bai-10';

export type GeographyLessonId =
  | 'dia-lao-dong'
  | 'dia-do-thi-hoa'
  | 'dia-co-cau-kinh-te'
  | 'dia-nong-nghiep'
  | 'dia-lam-thuy-san'
  | 'dia-cong-nghiep'
  | 'dia-tu-nhien'
  | 'dia-dan-cu'
  | 'dia-kinh-te'
  | 'dia-vung-kinh-te'
  | 'dia-khac'
  | `dia-bai-${number}`;

export type LessonId = HistoryLessonId | GeographyLessonId;
export type QuestionTypeFilter = 'all' | QuestionType;
export type KnowledgeImportance = 'trong_tam' | 'kien_thuc_nen' | 'mo_rong';
export type KnowledgeStatus = 'draft' | 'reviewed' | 'published';

export type QuestionType = 'mcq' | 'true_false';
export type McqOptionKey = 'A' | 'B' | 'C' | 'D';
export type StatementKey = 'a' | 'b' | 'c' | 'd';
export type DifficultyLevel = 'nhan_biet' | 'thong_hieu' | 'van_dung';
export type QuestionSource = 'de_cuong' | 'bo_sung';
export type ReviewStatus = 'approved' | 'needs_review';
export type TfScoringMode = 'graduated' | 'equal';
export type AttemptStatus = 'in_progress' | 'submitted' | 'abandoned';
export type LeaderboardPeriod = 'all' | 'week' | 'day';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
}

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'lich-su-12',
    name: 'Lịch sử 12',
    shortName: 'Lịch sử',
    description: 'Ôn tập Lịch sử lớp 12 (Bài 4 đến Bài 10) với câu hỏi trắc nghiệm 4 lựa chọn và Đúng/Sai.',
  },
  {
    id: 'dia-ly-12',
    name: 'Địa lí 12',
    shortName: 'Địa lí',
    description:
      'Ôn tập Địa lí lớp 12 theo đề cương HK I (Lao động, Đô thị hóa, Cơ cấu kinh tế, Nông – Lâm – Thủy sản, Công nghiệp).',
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectMeta> = SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SubjectId, SubjectMeta>,
);

export type SubjectCounts = Record<SubjectId, number>;

export interface McqOptions {
  A: string;
  B: string;
  C: string;
  D: string;
}

export interface TfStatements {
  a: string;
  b: string;
  c: string;
  d: string;
}

export interface TfAnswer {
  a: boolean;
  b: boolean;
  c: boolean;
  d: boolean;
}

export type PartialTfAnswer = Partial<Record<StatementKey, boolean>>;
export type CorrectAnswer = McqOptionKey | TfAnswer;
export type UserAnswer = McqOptionKey | PartialTfAnswer | null;
export type AnswersMap = Record<string, UserAnswer>;

export interface Question {
  id: string;
  subject: SubjectId;
  lesson: LessonId;
  questionType: QuestionType;
  questionText: string;
  passage: string | null;
  options: McqOptions | null;
  statements: TfStatements | null;
  correctAnswer: CorrectAnswer;
  explanation: string;
  difficulty: DifficultyLevel;
  source: QuestionSource;
  sourceRef: string;
  reviewStatus: ReviewStatus;
  reviewNote: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ClientQuestion {
  id: string;
  subject: SubjectId;
  lesson: LessonId;
  questionType: QuestionType;
  questionText: string;
  passage: string | null;
  options: McqOptions | null;
  statements: TfStatements | null;
  difficulty: DifficultyLevel;
  source: QuestionSource;
}

export interface ScoringConfig {
  basePointsPerQuestion: number;
  tfScoringMode: TfScoringMode;
  targetSecondsPerQuestion: number;
  speedBonusMax: number;
}

export interface PlayerSession {
  playerId: string;
  displayName: string;
  createdAt: string;
}

export interface GradedQuestionItem extends Question {
  userAnswer: UserAnswer;
  isFullyCorrect: boolean;
  isPartiallyCorrect: boolean;
  correctStatementsCount: number | null;
  earnedPoints: number;
  maxPoints: number;
}

export interface AttemptSummary {
  attemptId: string;
  playerId: string;
  displayName: string;
  subject: SubjectId;
  lessonFilter: LessonId | null;
  questionTypeFilter: QuestionTypeFilter | null;
  knowledgeLessonId: string | null;
  status: AttemptStatus;
  correctCount: number;
  wrongCount: number;
  partialCount: number;
  totalQuestions: number;
  answeredCount: number;
  tfStatementsCorrect: number;
  tfStatementsTotal: number;
  accuracyPoints: number;
  maxAccuracyPoints: number;
  speedBonus: number;
  accuracyPercent: number;
  score: number;
  completionTime: number;
  startedAt: string;
  completedAt: string | null;
}

export interface LiveAttemptStats {
  answeredCount: number;
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  totalQuestions: number;
  tfStatementsCorrect: number;
  tfStatementsTotal: number;
  accuracyPoints: number;
  maxAnsweredPoints: number;
  accuracyPercent: number;
  score: number;
}

export interface AnswerQuestionResponse {
  item: GradedQuestionItem;
  liveStats: LiveAttemptStats;
  isSessionComplete: boolean;
}

export interface ActiveAttemptResponse {
  attemptId: string;
  playerId: string;
  displayName: string;
  subject: SubjectId;
  lessonFilter: LessonId | null;
  questionTypeFilter: QuestionTypeFilter | null;
  knowledgeLessonId: string | null;
  status: 'in_progress';
  totalQuestions: number;
  selectedQuestionIds: string[];
  questions: ClientQuestion[];
  answers: AnswersMap;
  gradedItems: Record<string, GradedQuestionItem>;
  liveStats: LiveAttemptStats;
  scoringConfig: ScoringConfig;
  startedAt: string;
  elapsedSeconds: number;
}

export interface SubmittedAttemptResponse extends AttemptSummary {
  status: 'submitted';
  selectedQuestionIds: string[];
  answers: AnswersMap;
  scoringConfig: ScoringConfig;
  items: GradedQuestionItem[];
}

export interface LeaderboardEntry {
  rank: number;
  attemptId: string;
  playerId: string;
  displayName: string;
  subject: SubjectId;
  score: number;
  accuracyPoints: number;
  speedBonus: number;
  accuracyPercent: number;
  correctCount: number;
  totalQuestions: number;
  completionTime: number;
  completedAt: string;
  isCurrentPlayer: boolean;
}

export interface AdminLeaderboardPlayerSummary {
  playerId: string;
  displayName: string;
  attemptCount: number;
  bestScore: number;
  subjects: SubjectId[];
  latestCompletedAt: string;
}

export interface LessonMeta {
  id: LessonId;
  subject: SubjectId;
  shortLabel: string;
  title: string;
  group: 'trong_tam' | 'bo_tro' | 'chuyen_de';
  targetCount: number;
}

export const HISTORY_LESSONS: LessonMeta[] = [
  {
    id: 'bai-7',
    subject: 'lich-su-12',
    shortLabel: 'Bài 7',
    title: 'Cuộc kháng chiến chống thực dân Pháp (1945 – 1954)',
    group: 'trong_tam',
    targetCount: 20,
  },
  {
    id: 'bai-8',
    subject: 'lich-su-12',
    shortLabel: 'Bài 8',
    title: 'Cuộc kháng chiến chống Mỹ, cứu nước (1954 – 1975)',
    group: 'trong_tam',
    targetCount: 20,
  },
  {
    id: 'bai-9',
    subject: 'lich-su-12',
    shortLabel: 'Bài 9',
    title: 'Cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4 – 1975 đến nay. Một số bài học lịch sử',
    group: 'trong_tam',
    targetCount: 20,
  },
  {
    id: 'bai-10',
    subject: 'lich-su-12',
    shortLabel: 'Bài 10',
    title: 'Khái quát về công cuộc Đổi mới từ năm 1986 đến nay',
    group: 'trong_tam',
    targetCount: 20,
  },
  {
    id: 'bai-4',
    subject: 'lich-su-12',
    shortLabel: 'Bài 4',
    title: 'Sự ra đời và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)',
    group: 'bo_tro',
    targetCount: 7,
  },
  {
    id: 'bai-5',
    subject: 'lich-su-12',
    shortLabel: 'Bài 5',
    title: 'Cộng đồng ASEAN: Từ ý tưởng đến hiện thực',
    group: 'bo_tro',
    targetCount: 7,
  },
  {
    id: 'bai-6',
    subject: 'lich-su-12',
    shortLabel: 'Bài 6',
    title: 'Cách mạng tháng Tám năm 1945',
    group: 'bo_tro',
    targetCount: 6,
  },
];

export const GEOGRAPHY_LESSONS: LessonMeta[] = [
  {
    id: 'dia-lao-dong',
    subject: 'dia-ly-12',
    shortLabel: 'Lao động & Việc làm',
    title: 'Lao động và việc làm ở nước ta',
    group: 'trong_tam',
    targetCount: 10,
  },
  {
    id: 'dia-do-thi-hoa',
    subject: 'dia-ly-12',
    shortLabel: 'Đô thị hóa',
    title: 'Đô thị hóa ở nước ta',
    group: 'trong_tam',
    targetCount: 10,
  },
  {
    id: 'dia-co-cau-kinh-te',
    subject: 'dia-ly-12',
    shortLabel: 'Chuyển dịch cơ cấu KT',
    title: 'Chuyển dịch cơ cấu kinh tế',
    group: 'trong_tam',
    targetCount: 12,
  },
  {
    id: 'dia-nong-nghiep',
    subject: 'dia-ly-12',
    shortLabel: 'Nông nghiệp & Trang trại',
    title: 'Vấn đề phát triển nông nghiệp và tổ chức lãnh thổ nông nghiệp',
    group: 'trong_tam',
    targetCount: 16,
  },
  {
    id: 'dia-lam-thuy-san',
    subject: 'dia-ly-12',
    shortLabel: 'Lâm nghiệp & Thủy sản',
    title: 'Vấn đề phát triển ngành lâm nghiệp và thủy sản',
    group: 'trong_tam',
    targetCount: 16,
  },
  {
    id: 'dia-cong-nghiep',
    subject: 'dia-ly-12',
    shortLabel: 'Công nghiệp',
    title: 'Chuyển dịch cơ cấu và một số ngành công nghiệp trọng điểm',
    group: 'trong_tam',
    targetCount: 16,
  },
  {
    id: 'dia-tu-nhien',
    subject: 'dia-ly-12',
    shortLabel: 'Địa lí tự nhiên (nền)',
    title: 'Địa lí tự nhiên Việt Nam (kiến thức nền bổ trợ)',
    group: 'bo_tro',
    targetCount: 0,
  },
  {
    id: 'dia-vung-kinh-te',
    subject: 'dia-ly-12',
    shortLabel: 'Các vùng kinh tế',
    title: 'Địa lí các vùng kinh tế (ngoài phạm vi HK I)',
    group: 'chuyen_de',
    targetCount: 0,
  },
  {
    id: 'dia-khac',
    subject: 'dia-ly-12',
    shortLabel: 'Bài khác / Tổng hợp',
    title: 'Phân loại bổ sung theo đề cương / SGK Địa lí 12',
    group: 'chuyen_de',
    targetCount: 0,
  },
];

export const LESSONS: LessonMeta[] = [...HISTORY_LESSONS, ...GEOGRAPHY_LESSONS];

export const LESSON_MAP: Record<string, LessonMeta> = LESSONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, LessonMeta>,
);

export function getLessonsBySubject(subject: SubjectId | 'all'): LessonMeta[] {
  if (subject === 'all') return LESSONS;
  return subject === 'dia-ly-12' ? GEOGRAPHY_LESSONS : HISTORY_LESSONS;
}

export function getLessonShortLabel(lessonId: string): string {
  const meta = LESSON_MAP[lessonId];
  if (meta) return meta.shortLabel;
  const diaMatch = lessonId.match(/^dia-bai-(\d+)$/);
  if (diaMatch) return `Bài ${diaMatch[1]}`;
  return lessonId;
}

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  nhan_biet: 'Nhận biết',
  thong_hieu: 'Thông hiểu',
  van_dung: 'Vận dụng',
};

export const SOURCE_LABELS: Record<QuestionSource, string> = {
  de_cuong: 'Đề cương',
  bo_sung: 'Bổ sung (SGK)',
};

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  mcq: 'Trắc nghiệm 4 lựa chọn',
  true_false: 'Đúng / Sai',
};

export const ALLOWED_QUESTION_COUNTS = [20, 50, 70, 100] as const;

export const DEFAULT_SCORING_CONFIG: ScoringConfig = {
  basePointsPerQuestion: 10,
  tfScoringMode: 'graduated',
  targetSecondsPerQuestion: 30,
  speedBonusMax: 0,
};

export function computeSmallestAccuracyStep(
  basePointsPerQuestion: number,
  tfScoringMode: TfScoringMode,
): number {
  const factor = tfScoringMode === 'graduated' ? 0.05 : 0.25;
  return Math.round(basePointsPerQuestion * factor * 1000) / 1000;
}

export interface ImportPreviewRow {
  rowNumber: number;
  id: string;
  action: 'create' | 'update' | 'error';
  errors: string[];
  question?: Question;
}

// ==================== KNOWLEDGE HUB & VERSIONED CMS ====================

export const KNOWLEDGE_IMPORTANCE_LABELS: Record<KnowledgeImportance, string> = {
  trong_tam: 'Trọng tâm',
  kien_thuc_nen: 'Kiến thức nền',
  mo_rong: 'Mở rộng',
};

export const KNOWLEDGE_STATUS_LABELS: Record<KnowledgeStatus, string> = {
  draft: 'Bản nháp (Draft)',
  reviewed: 'Đã rà soát (Reviewed)',
  published: 'Đã công khai (Published)',
};

export interface KnowledgeChapter {
  id: string;
  subject: SubjectId;
  title: string;
  description: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface LessonQuestionCounts {
  total: number;
  mcq: number;
  trueFalse: number;
}

export interface KnowledgeLessonSummary {
  id: string;
  subject: SubjectId;
  chapterId: string;
  lessonKey: LessonId | null;
  title: string;
  summary: string;
  importance: KnowledgeImportance;
  sourceNote: string;
  sortOrder: number;
  publishedVersion: number;
  publishedAt: string | null;
  isCompleted: boolean;
  isBookmarked: boolean;
  questionCounts: LessonQuestionCounts;
}

export interface KnowledgeLessonDetail extends KnowledgeLessonSummary {
  contentMd: string;
  chapterTitle: string;
  prevLesson: { id: string; title: string } | null;
  nextLesson: { id: string; title: string } | null;
}

export interface KnowledgeHubResponse {
  subject: SubjectId;
  chapters: KnowledgeChapter[];
  lessons: KnowledgeLessonSummary[];
  stats: {
    totalLessons: number;
    coreCount: number;
    completedCount: number;
    bookmarkedCount: number;
  };
}

export interface AdminKnowledgeLesson {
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
  isPublished: boolean;
  hasUnpublishedChanges: boolean;
  currentVersion: number;
  publishedVersion: number;
  publishedTitle: string | null;
  publishedAt: string | null;
  questionCounts: LessonQuestionCounts;
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeLessonVersion {
  versionId: string;
  lessonId: string;
  versionNumber: number;
  status: KnowledgeStatus;
  title: string;
  summary: string;
  importance: KnowledgeImportance;
  sourceNote: string;
  contentMd: string;
  changeNote: string;
  createdAt: string;
}
