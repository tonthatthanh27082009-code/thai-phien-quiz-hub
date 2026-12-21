import { z } from 'zod';
import {
  FEEDBACK_LIMITS,
  NOTIFICATION_LIMITS,
  validateGoogleDriveUrl,
  type FeedbackCategory,
  type FeedbackStatus,
  type FeedbackSubject,
  type HistoryLessonId,
  type LessonId,
  type McqOptionKey,
  type NotificationPriority,
  type NotificationStatus,
  type NotificationTarget,
  type Question,
  type StatementKey,
  type SubjectId,
  type TfAnswer,
} from '../shared/types.js';

export const SUBJECT_IDS: [SubjectId, ...SubjectId[]] = ['lich-su-12', 'dia-ly-12'];

export const HISTORY_LESSON_IDS: HistoryLessonId[] = [
  'bai-4',
  'bai-5',
  'bai-6',
  'bai-7',
  'bai-8',
  'bai-9',
  'bai-10',
];

export const GEOGRAPHY_STATIC_LESSON_IDS = [
  'dia-lao-dong',
  'dia-do-thi-hoa',
  'dia-co-cau-kinh-te',
  'dia-nong-nghiep',
  'dia-lam-thuy-san',
  'dia-cong-nghiep',
  'dia-tu-nhien',
  'dia-dan-cu',
  'dia-kinh-te',
  'dia-vung-kinh-te',
  'dia-khac',
] as const;

export function isValidLessonForSubject(subject: SubjectId, lesson: string): lesson is LessonId {
  if (subject === 'lich-su-12') {
    return HISTORY_LESSON_IDS.includes(lesson as HistoryLessonId);
  }
  return (
    (GEOGRAPHY_STATIC_LESSON_IDS as readonly string[]).includes(lesson) ||
    /^dia-bai-\d{1,2}$/.test(lesson)
  );
}

export const sessionLoginSchema = z.object({
  accessCode: z.string().trim().min(1, 'Vui lòng nhập mã truy cập.'),
  displayName: z
    .string()
    .trim()
    .min(2, 'Tên hiển thị cần ít nhất 2 kí tự.')
    .max(40, 'Tên hiển thị tối đa 40 kí tự.'),
  forceNewPlayer: z.boolean().optional(),
});

export const updateDisplayNameSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, 'Tên hiển thị cần ít nhất 2 kí tự.')
    .max(40, 'Tên hiển thị tối đa 40 kí tự.'),
});

export const createAttemptSchema = z
  .object({
    subject: z.enum(SUBJECT_IDS).default('lich-su-12'),
    questionCount: z.number().int().min(1).max(200),
    lesson: z.string().trim().min(1).optional().nullable(),
    questionType: z.enum(['all', 'mcq', 'true_false']).optional().default('all'),
    knowledgeLessonId: z.string().trim().min(1).max(120).optional().nullable(),
  })
  .superRefine((val, ctx) => {
    if (val.lesson && !isValidLessonForSubject(val.subject, val.lesson)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Bài học "${val.lesson}" không thuộc môn "${val.subject}".`,
        path: ['lesson'],
      });
    }
  });

export const knowledgeChapterSchema = z.object({
  id: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[A-Za-z0-9_-]+$/, 'ID chương chỉ gồm chữ, số, dấu - và _.')
    .optional(),
  subject: z.enum(SUBJECT_IDS),
  title: z.string().trim().min(2, 'Tên chương/chủ đề quá ngắn.').max(200),
  description: z.string().trim().max(500).optional().default(''),
  sortOrder: z.number().int().min(0).max(9999).optional().default(0),
});

export const knowledgeLessonPayloadSchema = z
  .object({
    id: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[A-Za-z0-9_-]+$/, 'ID bài học chỉ gồm chữ, số, dấu - và _.')
      .optional(),
    subject: z.enum(SUBJECT_IDS),
    chapterId: z.string().trim().min(1, 'Vui lòng chọn chương/chủ đề.'),
    lessonKey: z
      .string()
      .trim()
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
    title: z.string().trim().min(3, 'Tiêu đề bài học quá ngắn.').max(220),
    summary: z.string().trim().max(600).optional().default(''),
    importance: z.enum(['trong_tam', 'kien_thuc_nen', 'mo_rong']).default('trong_tam'),
    sourceNote: z.string().trim().max(500).optional().default(''),
    sortOrder: z.number().int().min(0).max(9999).optional().default(0),
    contentMd: z.string().trim().min(10, 'Nội dung lý thuyết không được để trống.'),
    status: z.enum(['draft', 'reviewed', 'published']).optional(),
    changeNote: z.string().trim().max(300).optional().default(''),
  })
  .superRefine((val, ctx) => {
    if (val.lessonKey && !isValidLessonForSubject(val.subject, val.lessonKey)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Mã bài liên kết quiz "${val.lessonKey}" không thuộc môn "${val.subject}".`,
        path: ['lessonKey'],
      });
    }
  });

export const knowledgeStatusChangeSchema = z.object({
  status: z.enum(['draft', 'reviewed', 'published']),
  changeNote: z.string().trim().max(300).optional().default(''),
  unpublish: z.boolean().optional().default(false),
});

export const knowledgeReorderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        sortOrder: z.number().int().min(0).max(9999),
        chapterId: z.string().trim().min(1).optional(),
      }),
    )
    .min(1),
});

export const lessonProgressPatchSchema = z.object({
  isCompleted: z.boolean().optional(),
  isBookmarked: z.boolean().optional(),
});

export const FEEDBACK_CATEGORY_VALUES: [FeedbackCategory, ...FeedbackCategory[]] = [
  'add_question',
  'add_theory',
  'report_error',
  'share_material',
  'ui_feature',
  'other',
];

export const FEEDBACK_SUBJECT_VALUES: [FeedbackSubject, ...FeedbackSubject[]] = [
  'lich-su-12',
  'dia-ly-12',
  'both',
  'none',
];

export const FEEDBACK_STATUS_VALUES: [FeedbackStatus, ...FeedbackStatus[]] = [
  'new',
  'reviewing',
  'accepted',
  'resolved',
  'rejected',
];

export const createFeedbackSchema = z
  .object({
    category: z.enum(FEEDBACK_CATEGORY_VALUES, {
      errorMap: () => ({ message: 'Vui lòng chọn loại đóng góp hợp lệ.' }),
    }),
    subject: z.enum(FEEDBACK_SUBJECT_VALUES, {
      errorMap: () => ({ message: 'Vui lòng chọn môn học liên quan hợp lệ.' }),
    }),
    title: z
      .string()
      .trim()
      .min(
        FEEDBACK_LIMITS.titleMin,
        `Tiêu đề đóng góp cần ít nhất ${FEEDBACK_LIMITS.titleMin} kí tự.`,
      )
      .max(
        FEEDBACK_LIMITS.titleMax,
        `Tiêu đề đóng góp tối đa ${FEEDBACK_LIMITS.titleMax} kí tự.`,
      ),
    content: z
      .string()
      .trim()
      .min(
        FEEDBACK_LIMITS.contentMin,
        `Nội dung chi tiết cần ít nhất ${FEEDBACK_LIMITS.contentMin} kí tự.`,
      )
      .max(
        FEEDBACK_LIMITS.contentMax,
        `Nội dung chi tiết tối đa ${FEEDBACK_LIMITS.contentMax} kí tự.`,
      ),
    driveUrl: z
      .string()
      .trim()
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
  })
  .superRefine((val, ctx) => {
    if (val.driveUrl) {
      const check = validateGoogleDriveUrl(val.driveUrl);
      if (!check.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: check.error,
          path: ['driveUrl'],
        });
      }
    }
  })
  .transform((val) => {
    if (!val.driveUrl) {
      return { ...val, driveUrl: null as string | null };
    }
    const check = validateGoogleDriveUrl(val.driveUrl);
    return { ...val, driveUrl: check.valid ? check.normalized : null };
  });

export const feedbackStatusUpdateSchema = z.object({
  status: z.enum(FEEDBACK_STATUS_VALUES, {
    errorMap: () => ({ message: 'Trạng thái xử lý không hợp lệ.' }),
  }),
});

export const NOTIFICATION_PRIORITY_VALUES: [NotificationPriority, ...NotificationPriority[]] = [
  'normal',
  'important',
  'urgent',
];

export const NOTIFICATION_TARGET_VALUES: [NotificationTarget, ...NotificationTarget[]] = [
  'all',
  'lich-su-12',
  'dia-ly-12',
];

export const NOTIFICATION_STATUS_VALUES: [NotificationStatus, ...NotificationStatus[]] = [
  'draft',
  'published',
];

export const notificationPayloadSchema = z.object({
  title: z
    .string()
    .trim()
    .min(
      NOTIFICATION_LIMITS.titleMin,
      `Tiêu đề thông báo cần ít nhất ${NOTIFICATION_LIMITS.titleMin} kí tự.`,
    )
    .max(
      NOTIFICATION_LIMITS.titleMax,
      `Tiêu đề thông báo tối đa ${NOTIFICATION_LIMITS.titleMax} kí tự.`,
    ),
  content: z
    .string()
    .trim()
    .min(
      NOTIFICATION_LIMITS.contentMin,
      `Nội dung thông báo cần ít nhất ${NOTIFICATION_LIMITS.contentMin} kí tự.`,
    )
    .max(
      NOTIFICATION_LIMITS.contentMax,
      `Nội dung thông báo tối đa ${NOTIFICATION_LIMITS.contentMax} kí tự.`,
    ),
  priority: z
    .enum(NOTIFICATION_PRIORITY_VALUES, {
      errorMap: () => ({ message: 'Mức độ ưu tiên không hợp lệ.' }),
    })
    .default('normal'),
  target: z
    .enum(NOTIFICATION_TARGET_VALUES, {
      errorMap: () => ({ message: 'Đối tượng nhận thông báo không hợp lệ.' }),
    })
    .default('all'),
  status: z
    .enum(NOTIFICATION_STATUS_VALUES, {
      errorMap: () => ({ message: 'Trạng thái thông báo không hợp lệ.' }),
    })
    .default('draft'),
  isPinned: z.boolean().optional().default(false),
});

export const notificationPinSchema = z.object({
  isPinned: z.boolean(),
});

export const answersBodySchema = z.object({
  answers: z.record(z.string(), z.unknown()).default({}),
});

export const singleAnswerBodySchema = z.object({
  questionId: z.string().trim().min(1, 'Thiếu mã câu hỏi.'),
  answer: z.unknown(),
});

export const scoringConfigSchema = z.object({
  basePointsPerQuestion: z.number().min(1).max(100),
  tfScoringMode: z.enum(['graduated', 'equal']),
  targetSecondsPerQuestion: z.number().int().min(5).max(300),
  speedBonusMax: z.number().min(0).max(50),
});

export const adminLoginSchema = z.object({
  password: z.string().min(1, 'Vui lòng nhập mật khẩu quản trị.'),
});

export const adminSettingsUpdateSchema = z.object({
  scoringConfig: scoringConfigSchema.optional(),
  newAccessCode: z
    .string()
    .trim()
    .min(4, 'Mã truy cập mới cần ít nhất 4 kí tự.')
    .max(50, 'Mã truy cập mới tối đa 50 kí tự.')
    .optional(),
  currentAdminPassword: z.string().optional(),
  newAdminPassword: z
    .string()
    .min(6, 'Mật khẩu quản trị mới cần ít nhất 6 kí tự.')
    .max(100, 'Mật khẩu quản trị tối đa 100 kí tự.')
    .optional(),
});

const mcqOptionsSchema = z.object({
  A: z.string().trim().min(1, 'Thiếu nội dung phương án A.'),
  B: z.string().trim().min(1, 'Thiếu nội dung phương án B.'),
  C: z.string().trim().min(1, 'Thiếu nội dung phương án C.'),
  D: z.string().trim().min(1, 'Thiếu nội dung phương án D.'),
});

const tfStatementsSchema = z.object({
  a: z.string().trim().min(1, 'Thiếu nội dung ý a).'),
  b: z.string().trim().min(1, 'Thiếu nội dung ý b).'),
  c: z.string().trim().min(1, 'Thiếu nội dung ý c).'),
  d: z.string().trim().min(1, 'Thiếu nội dung ý d).'),
});

const tfAnswerSchema = z.object({
  a: z.boolean(),
  b: z.boolean(),
  c: z.boolean(),
  d: z.boolean(),
});

export const questionPayloadSchema = z
  .object({
    id: z
      .string()
      .trim()
      .min(2, 'ID câu hỏi cần ít nhất 2 kí tự.')
      .max(60, 'ID câu hỏi tối đa 60 kí tự.')
      .regex(/^[A-Za-z0-9_-]+$/, 'ID chỉ được gồm chữ cái, số, dấu gạch ngang (-) và gạch dưới (_).')
      .optional(),
    subject: z.enum(SUBJECT_IDS).default('lich-su-12'),
    lesson: z.string().trim().min(2, 'Vui lòng chọn bài học / chủ đề.'),
    questionType: z.enum(['mcq', 'true_false']),
    questionText: z.string().trim().min(5, 'Nội dung câu hỏi quá ngắn.'),
    passage: z
      .string()
      .trim()
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
    options: mcqOptionsSchema.nullable().optional(),
    statements: tfStatementsSchema.nullable().optional(),
    correctAnswer: z.unknown(),
    explanation: z.string().trim().min(3, 'Vui lòng nhập giải thích đáp án.'),
    difficulty: z.enum(['nhan_biet', 'thong_hieu', 'van_dung']),
    source: z.enum(['de_cuong', 'bo_sung']),
    sourceRef: z
      .string()
      .trim()
      .max(200)
      .optional()
      .transform((v) => (v && v.length > 0 ? v : 'Quản trị viên cập nhật')),
    reviewStatus: z.enum(['approved', 'needs_review']).default('approved'),
    reviewNote: z
      .string()
      .trim()
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
  })
  .superRefine((val, ctx) => {
    if (!isValidLessonForSubject(val.subject, val.lesson)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Bài học "${val.lesson}" không thuộc môn "${val.subject}".`,
        path: ['lesson'],
      });
    }
    if (val.questionType === 'mcq') {
      if (!val.options) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Câu trắc nghiệm 4 lựa chọn phải có đủ phương án A, B, C, D.',
          path: ['options'],
        });
      }
      if (
        typeof val.correctAnswer !== 'string' ||
        !['A', 'B', 'C', 'D'].includes(val.correctAnswer.trim().toUpperCase())
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Đáp án trắc nghiệm phải là A, B, C hoặc D.',
          path: ['correctAnswer'],
        });
      }
    } else {
      if (!val.statements) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Câu Đúng/Sai phải có đủ 4 ý a, b, c, d.',
          path: ['statements'],
        });
      }
      const parsed = tfAnswerSchema.safeParse(val.correctAnswer);
      if (!parsed.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Đáp án câu Đúng/Sai phải chỉ rõ true/false cho cả 4 ý a, b, c, d.',
          path: ['correctAnswer'],
        });
      }
    }
  });

export function parseTfAnswerFlexible(raw: unknown): TfAnswer | null {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    const out: Partial<TfAnswer> = {};
    for (const k of ['a', 'b', 'c', 'd'] as StatementKey[]) {
      const val = parseSingleBool(obj[k]);
      if (val === null) return null;
      out[k] = val;
    }
    return out as TfAnswer;
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (trimmed.startsWith('{')) {
      try {
        return parseTfAnswerFlexible(JSON.parse(trimmed));
      } catch {
        return null;
      }
    }
    const parts = trimmed
      .split(/[,;|/\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length !== 4) return null;
    const out: Partial<TfAnswer> = {};
    const keys: StatementKey[] = ['a', 'b', 'c', 'd'];
    for (let i = 0; i < 4; i += 1) {
      const cleaned = parts[i].replace(/^[abcd]\s*[:=\-)]\s*/i, '');
      const val = parseSingleBool(cleaned);
      if (val === null) return null;
      out[keys[i]] = val;
    }
    return out as TfAnswer;
  }
  return null;
}

function parseSingleBool(value: unknown): boolean | null {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') {
    if (value === 1) return true;
    if (value === 0) return false;
    return null;
  }
  if (typeof value !== 'string') return null;
  const norm = value.trim().toLowerCase().normalize('NFC');
  if (['true', 't', '1', 'd', 'đ', 'dung', 'đúng', 'yes', 'y'].includes(norm)) return true;
  if (['false', 'f', '0', 's', 'sai', 'no', 'n'].includes(norm)) return false;
  return null;
}

export function buildNormalizedQuestion(
  input: z.infer<typeof questionPayloadSchema>,
  id: string,
  timestamps: { createdAt: string; updatedAt: string },
): Question {
  if (input.questionType === 'mcq') {
    return {
      id,
      subject: input.subject,
      lesson: input.lesson as LessonId,
      questionType: 'mcq',
      questionText: input.questionText,
      passage: input.passage ?? null,
      options: input.options!,
      statements: null,
      correctAnswer: (input.correctAnswer as string).trim().toUpperCase() as McqOptionKey,
      explanation: input.explanation,
      difficulty: input.difficulty,
      source: input.source,
      sourceRef: input.sourceRef,
      reviewStatus: input.reviewStatus,
      reviewNote: input.reviewNote ?? null,
      createdAt: timestamps.createdAt,
      updatedAt: timestamps.updatedAt,
    };
  }
  return {
    id,
    subject: input.subject,
    lesson: input.lesson as LessonId,
    questionType: 'true_false',
    questionText: input.questionText,
    passage: input.passage ?? null,
    options: null,
    statements: input.statements!,
    correctAnswer: input.correctAnswer as TfAnswer,
    explanation: input.explanation,
    difficulty: input.difficulty,
    source: input.source,
    sourceRef: input.sourceRef,
    reviewStatus: input.reviewStatus,
    reviewNote: input.reviewNote ?? null,
    createdAt: timestamps.createdAt,
    updatedAt: timestamps.updatedAt,
  };
}
