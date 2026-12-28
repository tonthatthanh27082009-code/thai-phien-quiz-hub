export type SubjectId = 'lich-su-12' | 'dia-ly-12' | 'hoa-hoc-12' | 'sinh-hoc-12';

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

export type ChemistryLessonId =
  | 'hoa-bai-1'
  | 'hoa-bai-2'
  | 'hoa-bai-4'
  | 'hoa-bai-5'
  | 'hoa-bai-6'
  | 'hoa-bai-8'
  | 'hoa-bai-9'
  | 'hoa-bai-10'
  | 'hoa-bai-12'
  | 'hoa-bai-13'
  | 'hoa-bai-15'
  | 'hoa-bai-16'
  | `hoa-bai-${number}`;

export type BiologyLessonId =
  | 'sinh-bai-1'
  | 'sinh-bai-2'
  | 'sinh-bai-3'
  | 'sinh-bai-4'
  | 'sinh-bai-5'
  | 'sinh-bai-6'
  | 'sinh-bai-7'
  | 'sinh-bai-8'
  | 'sinh-bai-9'
  | 'sinh-bai-10'
  | 'sinh-bai-11'
  | 'sinh-bai-12'
  | 'sinh-bai-13'
  | 'sinh-bai-14'
  | 'sinh-bai-15'
  | 'sinh-bai-16'
  | `sinh-bai-${number}`;

export type LessonId =
  | HistoryLessonId
  | GeographyLessonId
  | ChemistryLessonId
  | BiologyLessonId;
export type QuestionTypeFilter = 'all' | QuestionType;
export type KnowledgeImportance = 'trong_tam' | 'kien_thuc_nen' | 'mo_rong';
export type KnowledgeStatus = 'draft' | 'reviewed' | 'published';

export type QuestionType = 'mcq' | 'true_false' | 'short_answer';
export type ShortAnswerMode = 'calculation' | 'select_count' | 'text';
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
  {
    id: 'hoa-hoc-12',
    name: 'Hóa học 12',
    shortName: 'Hóa học',
    description:
      'Ôn tập Hóa học lớp 12 HK I (Ester – Lipid, Carbohydrate, Nitrogen, Polymer, Pin điện & Điện phân) gồm trắc nghiệm, trả lời ngắn và tự luận từng bước.',
  },
  {
    id: 'sinh-hoc-12',
    name: 'Sinh học 12',
    shortName: 'Sinh học',
    description:
      'Ôn tập Sinh học lớp 12 HK I (Bài 1 đến Bài 16: Di truyền phân tử, NST, Quy luật di truyền, Đột biến, Di truyền học người) với đủ 4 dạng câu hỏi và hình minh họa.',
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

export function normalizeSubjectId(raw: string | null | undefined): SubjectId {
  if (raw === 'dia-ly-12') return 'dia-ly-12';
  if (raw === 'hoa-hoc-12') return 'hoa-hoc-12';
  if (raw === 'sinh-hoc-12') return 'sinh-hoc-12';
  return 'lich-su-12';
}

export function parseSubjectFilter(raw: string | null | undefined): SubjectId | 'all' {
  if (
    raw === 'lich-su-12' ||
    raw === 'dia-ly-12' ||
    raw === 'hoa-hoc-12' ||
    raw === 'sinh-hoc-12'
  ) {
    return raw;
  }
  return 'all';
}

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

export interface QuestionMediaItem {
  url: string;
  alt: string;
  caption?: string;
}

export interface ShortAnswerSelectItem {
  id: string;
  label: string;
}

export interface ShortAnswerSelectItemDetail extends ShortAnswerSelectItem {
  isCorrect: boolean;
  explanation: string;
}

export interface ShortAnswerCalculationConfig {
  mode: 'calculation';
  unit?: string;
  roundingNote?: string;
  tolerance: number;
  expectedNumber: number;
  displayAnswer: string;
}

export interface ShortAnswerSelectCountConfig {
  mode: 'select_count';
  promptLabel?: string;
  resultFormat?: 'count' | 'sequence';
  items: ShortAnswerSelectItemDetail[];
}

export interface ShortAnswerTextConfig {
  mode: 'text';
  placeholder?: string;
  acceptableAnswers: string[];
  displayAnswer: string;
  caseSensitive?: boolean;
}

export type ShortAnswerConfig =
  | ShortAnswerCalculationConfig
  | ShortAnswerSelectCountConfig
  | ShortAnswerTextConfig;

export type ClientShortAnswerConfig =
  | {
      mode: 'calculation';
      unit?: string;
      roundingNote?: string;
    }
  | {
      mode: 'select_count';
      promptLabel?: string;
      resultFormat?: 'count' | 'sequence';
      items: ShortAnswerSelectItem[];
    }
  | {
      mode: 'text';
      placeholder?: string;
    };

export type ShortAnswerUserAnswer =
  | { mode: 'calculation'; value: string }
  | { mode: 'select_count'; selectedIds: string[]; countInput?: string }
  | { mode: 'text'; value: string };

export type PartialTfAnswer = Partial<Record<StatementKey, boolean>>;
export type CorrectAnswer = McqOptionKey | TfAnswer | string | string[];
export type UserAnswer = McqOptionKey | PartialTfAnswer | ShortAnswerUserAnswer | null;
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
  shortAnswerConfig?: ShortAnswerConfig | null;
  media?: QuestionMediaItem[] | null;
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
  shortAnswerConfig?: ClientShortAnswerConfig | null;
  media?: QuestionMediaItem[] | null;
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

export const CHEMISTRY_LESSONS: LessonMeta[] = [
  {
    id: 'hoa-bai-1',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 1: Ester – Lipid',
    title: 'Chương 1 – Bài 1: Ester – Lipid',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-2',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 2: Xà phòng & Giặt rửa',
    title: 'Chương 1 – Bài 2: Xà phòng và chất giặt rửa',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-4',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 4: Glucose & Fructose',
    title: 'Chương 2 – Bài 4: Giới thiệu về carbohydrate. Glucose và fructose',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-5',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 5: Saccharose & Maltose',
    title: 'Chương 2 – Bài 5: Saccharose và maltose',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-6',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 6: Tinh bột & Cellulose',
    title: 'Chương 2 – Bài 6: Tinh bột và cellulose',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-8',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 8: Amine',
    title: 'Chương 3 – Bài 8: Amine',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-9',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 9: Amino acid & Peptide',
    title: 'Chương 3 – Bài 9: Amino acid và peptide',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-10',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 10: Protein & Enzyme',
    title: 'Chương 3 – Bài 10: Protein và enzyme',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-12',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 12: Đại cương Polymer',
    title: 'Chương 4 – Bài 12: Đại cương về polymer',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-13',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 13: Vật liệu Polymer',
    title: 'Chương 4 – Bài 13: Vật liệu polymer',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-15',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 15: Thế điện cực & Pin',
    title: 'Chương 5 – Bài 15: Thế điện cực và nguồn điện hoá học',
    group: 'trong_tam',
    targetCount: 0,
  },
  {
    id: 'hoa-bai-16',
    subject: 'hoa-hoc-12',
    shortLabel: 'Bài 16: Điện phân',
    title: 'Chương 5 – Bài 16: Điện phân',
    group: 'trong_tam',
    targetCount: 0,
  },
];

export const BIOLOGY_LESSONS: LessonMeta[] = [
  {
    id: 'sinh-bai-1',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 1: DNA & Tái bản DNA',
    title: 'Bài 1: DNA và cơ chế tái bản DNA',
    group: 'trong_tam',
    targetCount: 19,
  },
  {
    id: 'sinh-bai-2',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 2: Gene & Truyền TT di truyền',
    title: 'Bài 2: Gene, hệ gene và quá trình truyền thông tin di truyền',
    group: 'trong_tam',
    targetCount: 25,
  },
  {
    id: 'sinh-bai-3',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 3: Điều hòa biểu hiện gene',
    title: 'Bài 3: Điều hòa biểu hiện gene',
    group: 'trong_tam',
    targetCount: 14,
  },
  {
    id: 'sinh-bai-4',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 4: Đột biến gene',
    title: 'Bài 4: Đột biến gene',
    group: 'trong_tam',
    targetCount: 15,
  },
  {
    id: 'sinh-bai-5',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 5: Công nghệ gene',
    title: 'Bài 5: Công nghệ gene',
    group: 'trong_tam',
    targetCount: 15,
  },
  {
    id: 'sinh-bai-6',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 6: Thực hành tách chiết DNA',
    title: 'Bài 6: Thực hành tách chiết DNA',
    group: 'bo_tro',
    targetCount: 5,
  },
  {
    id: 'sinh-bai-7',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 7: Cấu trúc & chức năng NST',
    title: 'Bài 7: Cấu trúc và chức năng nhiễm sắc thể',
    group: 'trong_tam',
    targetCount: 13,
  },
  {
    id: 'sinh-bai-8',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 8: Học thuyết Mendel',
    title: 'Bài 8: Học thuyết di truyền Mendel',
    group: 'trong_tam',
    targetCount: 15,
  },
  {
    id: 'sinh-bai-9',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 9: Mở rộng học thuyết Mendel',
    title: 'Bài 9: Mở rộng học thuyết Mendel',
    group: 'trong_tam',
    targetCount: 15,
  },
  {
    id: 'sinh-bai-10',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 10: Di truyền giới tính',
    title: 'Bài 10: Di truyền giới tính và di truyền liên kết với giới tính',
    group: 'trong_tam',
    targetCount: 16,
  },
  {
    id: 'sinh-bai-11',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 11: Liên kết & Hoán vị gene',
    title: 'Bài 11: Liên kết gene và hoán vị gene',
    group: 'trong_tam',
    targetCount: 16,
  },
  {
    id: 'sinh-bai-12',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 12: Đột biến NST',
    title: 'Bài 12: Đột biến nhiễm sắc thể',
    group: 'trong_tam',
    targetCount: 23,
  },
  {
    id: 'sinh-bai-13',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 13: Di truyền học người',
    title: 'Bài 13: Di truyền học người và di truyền y học',
    group: 'trong_tam',
    targetCount: 13,
  },
  {
    id: 'sinh-bai-14',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 14: Thực hành quan sát ĐB NST',
    title: 'Bài 14: Thực hành quan sát một số dạng đột biến NST',
    group: 'bo_tro',
    targetCount: 2,
  },
  {
    id: 'sinh-bai-15',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 15: Di truyền ngoài nhân',
    title: 'Bài 15: Di truyền ngoài nhân',
    group: 'trong_tam',
    targetCount: 12,
  },
  {
    id: 'sinh-bai-16',
    subject: 'sinh-hoc-12',
    shortLabel: 'Bài 16: Tương tác KG–MT & Chọn giống',
    title: 'Bài 16: Tương tác giữa kiểu gene với môi trường và thành tựu chọn giống',
    group: 'trong_tam',
    targetCount: 14,
  },
];

export const LESSONS: LessonMeta[] = [
  ...HISTORY_LESSONS,
  ...GEOGRAPHY_LESSONS,
  ...CHEMISTRY_LESSONS,
  ...BIOLOGY_LESSONS,
];

export const LESSON_MAP: Record<string, LessonMeta> = LESSONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, LessonMeta>,
);

export function getLessonsBySubject(subject: SubjectId | 'all'): LessonMeta[] {
  if (subject === 'all') return LESSONS;
  if (subject === 'dia-ly-12') return GEOGRAPHY_LESSONS;
  if (subject === 'hoa-hoc-12') return CHEMISTRY_LESSONS;
  if (subject === 'sinh-hoc-12') return BIOLOGY_LESSONS;
  return HISTORY_LESSONS;
}

export function getLessonShortLabel(lessonId: string): string {
  const meta = LESSON_MAP[lessonId];
  if (meta) return meta.shortLabel;
  const diaMatch = lessonId.match(/^dia-bai-(\d+)$/);
  if (diaMatch) return `Bài ${diaMatch[1]}`;
  const hoaMatch = lessonId.match(/^hoa-bai-(\d+)$/);
  if (hoaMatch) return `Bài ${hoaMatch[1]}`;
  const sinhMatch = lessonId.match(/^sinh-bai-(\d+)$/);
  if (sinhMatch) return `Bài ${sinhMatch[1]}`;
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
  short_answer: 'Trả lời ngắn',
};

export const SHORT_ANSWER_MODE_LABELS: Record<ShortAnswerMode, string> = {
  calculation: 'Tính toán',
  select_count: 'Đếm & nhận diện',
  text: 'Kiến thức ngắn',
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
  shortAnswer: number;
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

// ==================== STUDENT FEEDBACK ("ĐÓNG GÓP Ý KIẾN") ====================

export type FeedbackCategory =
  | 'add_question'
  | 'add_theory'
  | 'report_error'
  | 'share_material'
  | 'ui_feature'
  | 'other';

export type FeedbackSubject =
  | 'lich-su-12'
  | 'dia-ly-12'
  | 'hoa-hoc-12'
  | 'sinh-hoc-12'
  | 'both'
  | 'none';

export type FeedbackStatus = 'new' | 'reviewing' | 'accepted' | 'resolved' | 'rejected';

export const FEEDBACK_CATEGORIES: readonly FeedbackCategory[] = [
  'add_question',
  'add_theory',
  'report_error',
  'share_material',
  'ui_feature',
  'other',
] as const;

export const FEEDBACK_CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  add_question: 'Đề xuất bổ sung câu hỏi',
  add_theory: 'Đề xuất bổ sung lý thuyết',
  report_error: 'Báo lỗi câu hỏi hoặc đáp án',
  share_material: 'Gửi đề cương, tài liệu ôn tập',
  ui_feature: 'Góp ý giao diện hoặc chức năng website',
  other: 'Ý kiến khác',
};

export const FEEDBACK_SUBJECTS: readonly FeedbackSubject[] = [
  'lich-su-12',
  'dia-ly-12',
  'hoa-hoc-12',
  'sinh-hoc-12',
  'both',
  'none',
] as const;

export const FEEDBACK_SUBJECT_LABELS: Record<FeedbackSubject, string> = {
  'lich-su-12': 'Lịch sử',
  'dia-ly-12': 'Địa lý',
  'hoa-hoc-12': 'Hóa học',
  'sinh-hoc-12': 'Sinh học',
  both: 'Nhiều môn / Tất cả',
  none: 'Không liên quan đến môn học',
};

export const FEEDBACK_STATUSES: readonly FeedbackStatus[] = [
  'new',
  'reviewing',
  'accepted',
  'resolved',
  'rejected',
] as const;

export const FEEDBACK_STATUS_LABELS: Record<FeedbackStatus, string> = {
  new: 'Mới',
  reviewing: 'Đang xem xét',
  accepted: 'Đã tiếp nhận',
  resolved: 'Đã xử lý',
  rejected: 'Không phù hợp',
};

export const FEEDBACK_LIMITS = {
  titleMin: 5,
  titleMax: 150,
  contentMin: 10,
  contentMax: 3000,
  driveUrlMax: 500,
} as const;

const DRIVE_ID_PATTERN = /^[A-Za-z0-9_-]{10,120}$/;

/**
 * Validates and normalizes an optional Google Drive share URL.
 * Strictly allows HTTPS links on drive.google.com (files/folders/open/uc/folderview)
 * and docs.google.com (Google Docs/Sheets/Slides stored in Drive).
 * Rejects arbitrary domains, non-HTTPS protocols, credentials, ports, and control chars.
 */
export function validateGoogleDriveUrl(
  raw: string,
): { valid: true; normalized: string | null } | { valid: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: true, normalized: null };
  }
  if (trimmed.length > FEEDBACK_LIMITS.driveUrlMax) {
    return {
      valid: false,
      error: `Đường dẫn Google Drive tối đa ${FEEDBACK_LIMITS.driveUrlMax} kí tự.`,
    };
  }
  if (/[\s\u0000-\u001f\u007f]/.test(trimmed)) {
    return {
      valid: false,
      error: 'Đường dẫn Google Drive không được chứa khoảng trắng hoặc kí tự không hợp lệ.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: 'Đường dẫn Google Drive không đúng định dạng URL.' };
  }

  if (parsed.protocol !== 'https:') {
    return {
      valid: false,
      error: 'Chỉ chấp nhận đường dẫn Google Drive sử dụng giao thức HTTPS.',
    };
  }
  if (parsed.username || parsed.password || parsed.port) {
    return { valid: false, error: 'Đường dẫn Google Drive không hợp lệ.' };
  }

  const host = parsed.hostname.toLowerCase();
  const pathname = parsed.pathname;

  if (host === 'drive.google.com') {
    const isFile = /^\/file(\/u\/\d+)?\/d\/[A-Za-z0-9_-]{10,120}(\/|$)/.test(pathname);
    const isFolder =
      /^\/drive(\/u\/\d+|\/mobile)?\/folders\/[A-Za-z0-9_-]{10,120}(\/|$)/.test(pathname);
    const idParam = parsed.searchParams.get('id') ?? '';
    const isIdQuery =
      (pathname === '/open' || pathname === '/uc' || pathname === '/folderview') &&
      DRIVE_ID_PATTERN.test(idParam);

    if (isFile || isFolder || isIdQuery) {
      return { valid: true, normalized: parsed.toString() };
    }
    return {
      valid: false,
      error:
        'Vui lòng dán đúng đường dẫn chia sẻ tệp hoặc thư mục Google Drive (ví dụ: https://drive.google.com/file/d/... hoặc https://drive.google.com/drive/folders/...).',
    };
  }

  if (host === 'docs.google.com') {
    const isDriveDoc =
      /^\/(document|spreadsheets|presentation)(\/u\/\d+)?\/d\/[A-Za-z0-9_-]{10,120}(\/|$)/.test(
        pathname,
      );
    if (isDriveDoc) {
      return { valid: true, normalized: parsed.toString() };
    }
    return {
      valid: false,
      error: 'Chỉ chấp nhận link Google Drive hoặc tệp Google Docs / Sheets / Slides hợp lệ.',
    };
  }

  return {
    valid: false,
    error: 'Chỉ chấp nhận đường dẫn Google Drive hợp lệ (drive.google.com hoặc tệp Google Docs/Sheets/Slides).',
  };
}

export interface FeedbackItem {
  id: string;
  playerId: string;
  senderName: string;
  category: FeedbackCategory;
  subject: FeedbackSubject;
  title: string;
  content: string;
  driveUrl: string | null;
  status: FeedbackStatus;
  createdAt: string;
  updatedAt: string;
}

export interface FeedbackSubmitResponse {
  id: string;
  senderName: string;
  category: FeedbackCategory;
  subject: FeedbackSubject;
  title: string;
  driveUrl: string | null;
  status: FeedbackStatus;
  createdAt: string;
}

export interface AdminFeedbackStats {
  total: number;
  newCount: number;
  reviewingCount: number;
  acceptedCount: number;
  resolvedCount: number;
  rejectedCount: number;
}

export interface AdminFeedbackListResponse {
  items: FeedbackItem[];
  stats: AdminFeedbackStats;
}

// ==================== NOTIFICATION CENTER ("HỆ THỐNG THÔNG BÁO") ====================

export type NotificationPriority = 'normal' | 'important' | 'urgent';
export type NotificationTarget =
  | 'all'
  | 'lich-su-12'
  | 'dia-ly-12'
  | 'hoa-hoc-12'
  | 'sinh-hoc-12';
export type NotificationStatus = 'draft' | 'published';

export const NOTIFICATION_PRIORITIES: readonly NotificationPriority[] = [
  'normal',
  'important',
  'urgent',
] as const;

export const NOTIFICATION_PRIORITY_LABELS: Record<NotificationPriority, string> = {
  normal: 'Bình thường',
  important: 'Quan trọng',
  urgent: 'Khẩn cấp',
};

export const NOTIFICATION_TARGETS: readonly NotificationTarget[] = [
  'all',
  'lich-su-12',
  'dia-ly-12',
  'hoa-hoc-12',
  'sinh-hoc-12',
] as const;

export const NOTIFICATION_TARGET_LABELS: Record<NotificationTarget, string> = {
  all: 'Tất cả học sinh',
  'lich-su-12': 'Học sinh sử dụng môn Lịch sử',
  'dia-ly-12': 'Học sinh sử dụng môn Địa lý',
  'hoa-hoc-12': 'Học sinh sử dụng môn Hóa học',
  'sinh-hoc-12': 'Học sinh sử dụng môn Sinh học',
};

export const NOTIFICATION_STATUSES: readonly NotificationStatus[] = [
  'published',
  'draft',
] as const;

export const NOTIFICATION_STATUS_LABELS: Record<NotificationStatus, string> = {
  published: 'Đã đăng',
  draft: 'Bản nháp',
};

export const NOTIFICATION_LIMITS = {
  titleMin: 3,
  titleMax: 160,
  contentMin: 5,
  contentMax: 5000,
} as const;

export function buildNotificationPreview(content: string, maxLength = 140): string {
  const plain = content
    .replace(/\r\n/g, '\n')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength - 1).trimEnd()}…`;
}

export interface StudentNotificationItem {
  id: string;
  title: string;
  content: string;
  preview: string;
  priority: NotificationPriority;
  target: NotificationTarget;
  isPinned: boolean;
  authorName: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  isRead: boolean;
  readAt: string | null;
}

export interface StudentNotificationsResponse {
  items: StudentNotificationItem[];
  unreadCount: number;
}

export interface AdminNotificationItem {
  id: string;
  title: string;
  content: string;
  priority: NotificationPriority;
  target: NotificationTarget;
  status: NotificationStatus;
  isPinned: boolean;
  readCount: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface AdminNotificationStats {
  total: number;
  publishedCount: number;
  draftCount: number;
  pinnedCount: number;
  totalReads: number;
}

export interface AdminNotificationsListResponse {
  items: AdminNotificationItem[];
  stats: AdminNotificationStats;
}

// ==================== CHEMISTRY STEP-BY-STEP ESSAYS ("TỰ LUẬN TỪNG BƯỚC") ====================

export type EssayStepType = 'number' | 'coefficients' | 'text' | 'multi_select' | 'self_check';
export type EssayStatus = 'draft' | 'published';

export interface EssayStepSelfCheckCriterion {
  id: string;
  label: string;
  points: number;
}

export interface EssayStepNumber {
  id: string;
  title: string;
  promptMd: string;
  type: 'number';
  unit?: string;
  roundingNote?: string;
  formulaHint: string;
  expectedNumber: number;
  tolerance: number;
  displayAnswer: string;
  explanationMd: string;
}

export interface EssayStepCoefficients {
  id: string;
  title: string;
  promptMd: string;
  type: 'coefficients';
  equationSegments: string[];
  conditionLabel?: string;
  formulaHint: string;
  expectedCoefficients: number[];
  alternateCoefficients?: number[][];
  displayAnswer: string;
  explanationMd: string;
}

export interface EssayStepText {
  id: string;
  title: string;
  promptMd: string;
  type: 'text';
  placeholder?: string;
  formulaHint: string;
  acceptableAnswers: string[];
  displayAnswer: string;
  explanationMd: string;
}

export interface EssayStepMultiSelectOption {
  id: string;
  label: string;
  isCorrect: boolean;
  explanation: string;
}

export interface EssayStepMultiSelect {
  id: string;
  title: string;
  promptMd: string;
  type: 'multi_select';
  formulaHint: string;
  options: EssayStepMultiSelectOption[];
  displayAnswer: string;
  explanationMd: string;
}

export interface EssayStepSelfCheck {
  id: string;
  title: string;
  promptMd: string;
  type: 'self_check';
  placeholder?: string;
  formulaHint: string;
  rubric: EssayStepSelfCheckCriterion[];
  displayAnswer: string;
  explanationMd: string;
}

export type EssayStep =
  | EssayStepNumber
  | EssayStepCoefficients
  | EssayStepText
  | EssayStepMultiSelect
  | EssayStepSelfCheck;

export type ClientEssayStep =
  | {
      id: string;
      title: string;
      promptMd: string;
      type: 'number';
      unit?: string;
      roundingNote?: string;
      formulaHint: string;
    }
  | {
      id: string;
      title: string;
      promptMd: string;
      type: 'coefficients';
      equationSegments: string[];
      conditionLabel?: string;
      formulaHint: string;
    }
  | {
      id: string;
      title: string;
      promptMd: string;
      type: 'text';
      placeholder?: string;
      formulaHint: string;
    }
  | {
      id: string;
      title: string;
      promptMd: string;
      type: 'multi_select';
      formulaHint: string;
      options: Array<{ id: string; label: string }>;
    }
  | {
      id: string;
      title: string;
      promptMd: string;
      type: 'self_check';
      placeholder?: string;
      formulaHint: string;
    };

export type EssayStepAnswer =
  | { type: 'number'; value: string }
  | { type: 'coefficients'; values: string[] }
  | { type: 'text'; value: string }
  | { type: 'multi_select'; selectedIds: string[] }
  | { type: 'self_check'; text: string; checkedCriterionIds: string[] };

export interface EssayStepCheckResult {
  stepId: string;
  isCorrect: boolean;
  userAnswer: EssayStepAnswer;
  displayAnswer: string;
  explanationMd: string;
  optionFeedback?: Array<{ id: string; isCorrect: boolean; explanation: string }>;
  rubric?: EssayStepSelfCheckCriterion[];
  selfScore?: number;
  maxSelfScore?: number;
  checkedAt: string;
}

export interface ChemistryEssaySummary {
  id: string;
  subject: SubjectId;
  lesson: LessonId;
  examRef: string;
  title: string;
  difficulty: DifficultyLevel;
  sortOrder: number;
  totalSteps: number;
  completedSteps: number;
  isCompleted: boolean;
  revealedSolution: boolean;
}

export interface ChemistryEssayDetail extends ChemistryEssaySummary {
  problemMd: string;
  media: QuestionMediaItem[];
  steps: ClientEssayStep[];
  stepAnswers: Record<string, EssayStepAnswer>;
  stepResults: Record<string, EssayStepCheckResult>;
  fullSolutionMd: string | null; // null until revealedSolution === true
  prevEssay: { id: string; title: string } | null;
  nextEssay: { id: string; title: string } | null;
}

export interface AdminChemistryEssay {
  id: string;
  subject: SubjectId;
  lesson: LessonId;
  examRef: string;
  title: string;
  problemMd: string;
  media: QuestionMediaItem[];
  steps: EssayStep[];
  fullSolutionMd: string;
  difficulty: DifficultyLevel;
  sortOrder: number;
  status: EssayStatus;
  createdAt: string;
  updatedAt: string;
}

// ==================== HISTORY 12 ESSAYS (Q3 & Q4) + RECALL SYSTEM ====================

export type HistoryQuestionNumber = 2 | 3 | 4;

export type HistoryDistractorType =
  | 'wrong_event'
  | 'wrong_time'
  | 'wrong_actor'
  | 'cause_effect_swap'
  | 'detail_altered'
  | 'cross_question'
  | 'off_focus';

export const HISTORY_DISTRACTOR_LABELS: Record<HistoryDistractorType, string> = {
  wrong_event: 'Nhầm sự kiện lịch sử khác',
  wrong_time: 'Sai mốc thời gian / số năm',
  wrong_actor: 'Sai nhân vật / chủ thể',
  cause_effect_swap: 'Đảo ngược nguyên nhân – kết quả',
  detail_altered: 'Thay đổi chi tiết quan trọng',
  cross_question: 'Nhầm nội dung giữa các câu tự luận',
  off_focus: 'Không đúng trọng tâm câu hỏi',
};

export interface HistoryEssayComparisonRow {
  code: string;
  section: string;
  sourcePoint: string;
  detailedSummary: string;
  conciseSummary: string;
}

export interface HistoryRecallOption {
  id: string;
  text: string;
  rephrasedText: string;
  isCorrect: boolean;
  sourcePointCode?: string | null;
  distractorType?: HistoryDistractorType | null;
  explanation: string;
}

export interface HistoryRecallGroup {
  id: string;
  title: string;
  sectionLabel: string;
  prompt: string;
  rephrasedPrompt: string;
  referenceAnswerMd: string;
  options: HistoryRecallOption[];
}

export interface HistoryEssayMeta {
  kind: 'history_recall_v1';
  questionNumber: HistoryQuestionNumber;
  sourceUrl: string;
  sourceSection: string;
  recallEnabled: boolean;
  reviewedAt: string | null;
  comparisonRows: HistoryEssayComparisonRow[];
}

export interface AdminHistoryEssay {
  id: string;
  subject: 'lich-su-12';
  lesson: LessonId;
  questionNumber: HistoryQuestionNumber;
  examRef: string;
  title: string;
  detailedMd: string;
  conciseMd: string;
  comparisonRows: HistoryEssayComparisonRow[];
  recallGroups: HistoryRecallGroup[];
  recallEnabled: boolean;
  sourceUrl: string;
  sourceSection: string;
  reviewedAt: string | null;
  sortOrder: number;
  status: EssayStatus;
  createdAt: string;
  updatedAt: string;
}

export interface StudentHistoryEssayStudy {
  id: string;
  questionNumber: HistoryQuestionNumber;
  lesson: LessonId;
  examRef: string;
  title: string;
  detailedMd: string;
  conciseMd: string;
  comparisonRows: HistoryEssayComparisonRow[];
  recallEnabled: boolean;
  recallGroupCount: number;
  sortOrder: number;
}

export interface ClientHistoryRecallOption {
  id: string;
  text: string;
}

export interface ClientHistoryRecallGroup {
  essayId: string;
  questionNumber: HistoryQuestionNumber;
  essayTitle: string;
  groupId: string;
  title: string;
  sectionLabel: string;
  prompt: string;
  isRephrased: boolean;
  options: ClientHistoryRecallOption[];
  weakOptionCount?: number;
}

export type HistoryRecallMode = 'single_question' | 'mixed_exam' | 'mistake_review';

export interface HistoryRecallOptionFeedback {
  id: string;
  text: string;
  isCorrect: boolean;
  selected: boolean;
  status: 'correct_picked' | 'missed_correct' | 'wrong_picked' | 'correct_ignored';
  sourcePointCode?: string | null;
  distractorType?: HistoryDistractorType | null;
  explanation: string;
}

export interface HistoryRecallGroupGradeResult {
  essayId: string;
  questionNumber: HistoryQuestionNumber;
  groupId: string;
  title: string;
  sectionLabel: string;
  prompt: string;
  score: number;
  maxScore: number;
  correctTotal: number;
  correctPicked: number;
  missedCount: number;
  wrongPicked: number;
  isPerfect: boolean;
  referenceAnswerMd: string;
  optionFeedback: HistoryRecallOptionFeedback[];
}

export interface HistoryRecallGradeResponse {
  mode: HistoryRecallMode;
  totalScore: number;
  maxTotalScore: number;
  accuracyPercent: number;
  perfectGroupCount: number;
  totalGroupCount: number;
  results: HistoryRecallGroupGradeResult[];
  mistakeSummary: HistoryRecallMistakeSummary;
  gradedAt: string;
}

export interface HistoryOptionMistakeRecord {
  essayId: string;
  questionNumber: HistoryQuestionNumber;
  groupId: string;
  groupTitle: string;
  optionId: string;
  isCorrectOption: boolean;
  missedCount: number;
  wrongPickedCount: number;
  needsReview: boolean;
  lastMistakeAt: string | null;
  lastMasteredAt: string | null;
}

export interface HistoryRecallMistakeSummary {
  totalTrackedMistakes: number;
  activeReviewCount: number;
  missedCorrectActiveCount: number;
  wrongDistractorActiveCount: number;
  masteredMistakeCount: number;
  completedGroupCount: number;
  totalGroupCount: number;
  weakItems: Array<{
    essayId: string;
    questionNumber: HistoryQuestionNumber;
    groupId: string;
    groupTitle: string;
    optionId: string;
    kind: 'missed_correct' | 'wrong_distractor';
    labelPreview: string;
    mistakeCount: number;
  }>;
}
