import { z } from 'zod';
import {
  FEEDBACK_LIMITS,
  NOTIFICATION_LIMITS,
  validateGoogleDriveUrl,
  type BiologyLessonId,
  type ChemistryLessonId,
  type EssayStatus,
  type EssayStep,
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
  type QuestionMediaItem,
  type ShortAnswerConfig,
  type StatementKey,
  type SubjectId,
  type TfAnswer,
} from '../shared/types.js';

export const SUBJECT_IDS: [SubjectId, ...SubjectId[]] = [
  'lich-su-12',
  'dia-ly-12',
  'hoa-hoc-12',
  'sinh-hoc-12',
];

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

export const CHEMISTRY_STATIC_LESSON_IDS: ChemistryLessonId[] = [
  'hoa-bai-1',
  'hoa-bai-2',
  'hoa-bai-4',
  'hoa-bai-5',
  'hoa-bai-6',
  'hoa-bai-8',
  'hoa-bai-9',
  'hoa-bai-10',
  'hoa-bai-12',
  'hoa-bai-13',
  'hoa-bai-15',
  'hoa-bai-16',
];

export const BIOLOGY_STATIC_LESSON_IDS: BiologyLessonId[] = [
  'sinh-bai-1',
  'sinh-bai-2',
  'sinh-bai-3',
  'sinh-bai-4',
  'sinh-bai-5',
  'sinh-bai-6',
  'sinh-bai-7',
  'sinh-bai-8',
  'sinh-bai-9',
  'sinh-bai-10',
  'sinh-bai-11',
  'sinh-bai-12',
  'sinh-bai-13',
  'sinh-bai-14',
  'sinh-bai-15',
  'sinh-bai-16',
];

export function isValidLessonForSubject(subject: SubjectId, lesson: string): lesson is LessonId {
  if (subject === 'lich-su-12') {
    return HISTORY_LESSON_IDS.includes(lesson as HistoryLessonId);
  }
  if (subject === 'hoa-hoc-12') {
    return (
      (CHEMISTRY_STATIC_LESSON_IDS as readonly string[]).includes(lesson) ||
      /^hoa-bai-\d{1,2}$/.test(lesson)
    );
  }
  if (subject === 'sinh-hoc-12') {
    return (
      (BIOLOGY_STATIC_LESSON_IDS as readonly string[]).includes(lesson) ||
      /^sinh-bai-\d{1,2}$/.test(lesson)
    );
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
    questionCount: z.number().int().min(1).max(500),
    lesson: z.string().trim().min(1).optional().nullable(),
    questionType: z.enum(['all', 'mcq', 'true_false', 'short_answer']).optional().default('all'),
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
  'hoa-hoc-12',
  'sinh-hoc-12',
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
  'hoa-hoc-12',
  'sinh-hoc-12',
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

const questionMediaItemSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1)
    .max(300)
    .refine(
      (u) => u.startsWith('/images/') || u.startsWith('https://'),
      'Đường dẫn hình ảnh phải bắt đầu bằng /images/ hoặc https://.',
    ),
  alt: z.string().trim().min(1).max(250),
  caption: z.string().trim().max(300).optional(),
});

const shortAnswerConfigSchema = z.discriminatedUnion('mode', [
  z.object({
    mode: z.literal('calculation'),
    unit: z.string().trim().max(60).optional(),
    roundingNote: z.string().trim().max(200).optional(),
    tolerance: z.number().min(0).max(1000).default(0.01),
    expectedNumber: z.number().finite(),
    displayAnswer: z.string().trim().min(1).max(120),
  }),
  z.object({
    mode: z.literal('select_count'),
    promptLabel: z.string().trim().max(200).optional(),
    resultFormat: z.enum(['count', 'sequence']).optional().default('count'),
    items: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(40),
          label: z.string().trim().min(1).max(400),
          isCorrect: z.boolean(),
          explanation: z.string().trim().min(2).max(800),
        }),
      )
      .min(2, 'Câu đếm & nhận diện cần ít nhất 2 mục lựa chọn.')
      .max(15),
  }),
  z.object({
    mode: z.literal('text'),
    placeholder: z.string().trim().max(200).optional(),
    acceptableAnswers: z.array(z.string().trim().min(1).max(200)).min(1),
    displayAnswer: z.string().trim().min(1).max(200),
    caseSensitive: z.boolean().optional().default(false),
  }),
]);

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
    questionType: z.enum(['mcq', 'true_false', 'short_answer']),
    questionText: z.string().trim().min(5, 'Nội dung câu hỏi quá ngắn.'),
    passage: z
      .string()
      .trim()
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
    options: mcqOptionsSchema.nullable().optional(),
    statements: tfStatementsSchema.nullable().optional(),
    shortAnswerConfig: shortAnswerConfigSchema.nullable().optional(),
    media: z.array(questionMediaItemSchema).nullable().optional(),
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
    } else if (val.questionType === 'true_false') {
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
    } else {
      if (!val.shortAnswerConfig) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Câu trả lời ngắn phải có cấu hình shortAnswerConfig (tính toán / đếm & nhận diện / kiến thức).',
          path: ['shortAnswerConfig'],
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
      shortAnswerConfig: null,
      media: input.media && input.media.length > 0 ? (input.media as QuestionMediaItem[]) : null,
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
  if (input.questionType === 'true_false') {
    return {
      id,
      subject: input.subject,
      lesson: input.lesson as LessonId,
      questionType: 'true_false',
      questionText: input.questionText,
      passage: input.passage ?? null,
      options: null,
      statements: input.statements!,
      shortAnswerConfig: null,
      media: input.media && input.media.length > 0 ? (input.media as QuestionMediaItem[]) : null,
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
  const cfg = input.shortAnswerConfig!;
  const derivedCorrect =
    cfg.mode === 'select_count'
      ? cfg.items.filter((it) => it.isCorrect).map((it) => it.id)
      : cfg.displayAnswer;
  return {
    id,
    subject: input.subject,
    lesson: input.lesson as LessonId,
    questionType: 'short_answer',
    questionText: input.questionText,
    passage: input.passage ?? null,
    options: null,
    statements: null,
    shortAnswerConfig: cfg,
    media: input.media && input.media.length > 0 ? (input.media as QuestionMediaItem[]) : null,
    correctAnswer: derivedCorrect,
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

const essayStepSchema = z.discriminatedUnion('type', [
  z.object({
    id: z.string().trim().min(1).max(40),
    title: z.string().trim().min(2).max(200),
    promptMd: z.string().trim().min(3).max(2000),
    type: z.literal('number'),
    unit: z.string().trim().max(60).optional(),
    roundingNote: z.string().trim().max(200).optional(),
    formulaHint: z.string().trim().min(2).max(1000),
    expectedNumber: z.number().finite(),
    tolerance: z.number().min(0).max(1000).default(0.01),
    displayAnswer: z.string().trim().min(1).max(120),
    explanationMd: z.string().trim().min(2).max(2000),
  }),
  z.object({
    id: z.string().trim().min(1).max(40),
    title: z.string().trim().min(2).max(200),
    promptMd: z.string().trim().min(3).max(2000),
    type: z.literal('coefficients'),
    equationSegments: z.array(z.string()).min(2),
    conditionLabel: z.string().trim().max(120).optional(),
    formulaHint: z.string().trim().min(2).max(1000),
    expectedCoefficients: z.array(z.number().int().min(1).max(100)).min(1),
    alternateCoefficients: z.array(z.array(z.number().int().min(1).max(100))).optional(),
    displayAnswer: z.string().trim().min(1).max(300),
    explanationMd: z.string().trim().min(2).max(2000),
  }),
  z.object({
    id: z.string().trim().min(1).max(40),
    title: z.string().trim().min(2).max(200),
    promptMd: z.string().trim().min(3).max(2000),
    type: z.literal('text'),
    placeholder: z.string().trim().max(200).optional(),
    formulaHint: z.string().trim().min(2).max(1000),
    acceptableAnswers: z.array(z.string().trim().min(1).max(300)).min(1),
    displayAnswer: z.string().trim().min(1).max(300),
    explanationMd: z.string().trim().min(2).max(2000),
  }),
  z.object({
    id: z.string().trim().min(1).max(40),
    title: z.string().trim().min(2).max(200),
    promptMd: z.string().trim().min(3).max(2000),
    type: z.literal('multi_select'),
    formulaHint: z.string().trim().min(2).max(1000),
    options: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(40),
          label: z.string().trim().min(1).max(500),
          isCorrect: z.boolean(),
          explanation: z.string().trim().min(2).max(800),
        }),
      )
      .min(2)
      .max(10),
    displayAnswer: z.string().trim().min(1).max(300),
    explanationMd: z.string().trim().min(2).max(2000),
  }),
  z.object({
    id: z.string().trim().min(1).max(40),
    title: z.string().trim().min(2).max(200),
    promptMd: z.string().trim().min(3).max(2000),
    type: z.literal('self_check'),
    placeholder: z.string().trim().max(300).optional(),
    formulaHint: z.string().trim().min(2).max(1500),
    rubric: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(40),
          label: z.string().trim().min(2).max(600),
          points: z.number().min(0).max(20),
        }),
      )
      .min(1)
      .max(12),
    displayAnswer: z.string().trim().min(1).max(500),
    explanationMd: z.string().trim().min(2).max(2000),
  }),
]);

export const bulkReviewQuestionsSchema = z.object({
  ids: z.array(z.string().trim().min(1).max(80)).min(1, 'Vui lòng chọn ít nhất 1 câu hỏi.').max(300),
  reviewStatus: z.enum(['approved', 'needs_review']),
  reviewNote: z
    .string()
    .trim()
    .max(500)
    .nullable()
    .optional(),
});

export const essayPayloadSchema = z.object({
  id: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[A-Za-z0-9_-]+$/)
    .optional(),
  subject: z.enum(SUBJECT_IDS).default('hoa-hoc-12'),
  lesson: z.string().trim().min(2),
  examRef: z.string().trim().min(1).max(120),
  title: z.string().trim().min(3).max(220),
  problemMd: z.string().trim().min(10).max(5000),
  media: z.array(questionMediaItemSchema).optional().default([]),
  steps: z.array(essayStepSchema).min(1).max(10),
  fullSolutionMd: z.string().trim().min(10).max(10000),
  difficulty: z.enum(['nhan_biet', 'thong_hieu', 'van_dung']).default('thong_hieu'),
  sortOrder: z.number().int().min(0).max(9999).optional().default(0),
  status: z.enum(['draft', 'published'] as [EssayStatus, ...EssayStatus[]]).default('published'),
});

export const essayCheckStepBodySchema = z.object({
  stepId: z.string().trim().min(1).max(40),
  answer: z.unknown(),
});

// ==================== HISTORY 12 ESSAYS (Q3 & Q4) + RECALL ====================

const historyDistractorTypeSchema = z.enum([
  'wrong_event',
  'wrong_time',
  'wrong_actor',
  'cause_effect_swap',
  'detail_altered',
  'cross_question',
  'off_focus',
]);

export const historyComparisonRowSchema = z.object({
  code: z.string().trim().min(2).max(40),
  section: z.string().trim().min(2).max(120),
  sourcePoint: z.string().trim().min(5).max(1200),
  detailedSummary: z.string().trim().min(5).max(1200),
  conciseSummary: z.string().trim().min(5).max(1200),
});

export const historyRecallOptionSchema = z.object({
  id: z.string().trim().min(2).max(60),
  text: z.string().trim().min(5, 'Nội dung ý quá ngắn.').max(1000),
  rephrasedText: z
    .string()
    .trim()
    .min(5, 'Vui lòng nhập cách diễn đạt lại cho chế độ Ôn tập ý sai.')
    .max(1000),
  isCorrect: z.boolean(),
  sourcePointCode: z
    .string()
    .trim()
    .max(40)
    .nullable()
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  distractorType: historyDistractorTypeSchema.nullable().optional(),
  explanation: z.string().trim().min(5, 'Mỗi lựa chọn cần có giải thích rõ ràng.').max(1200),
});

export const historyRecallGroupSchema = z
  .object({
    id: z.string().trim().min(2).max(60),
    title: z.string().trim().min(3).max(240),
    sectionLabel: z.string().trim().min(2).max(120),
    prompt: z.string().trim().min(5).max(600),
    rephrasedPrompt: z.string().trim().min(5).max(600),
    referenceAnswerMd: z.string().trim().min(10).max(4000),
    options: z.array(historyRecallOptionSchema).min(3).max(16),
  })
  .superRefine((group, ctx) => {
    const correctCount = group.options.filter((o) => o.isCorrect).length;
    const wrongCount = group.options.length - correctCount;
    if (correctCount < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Nhóm "${group.title}" cần ít nhất 1 ý đúng.`,
      });
    }
    if (wrongCount < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Nhóm "${group.title}" cần ít nhất 1 ý gây nhiễu.`,
      });
    }
    const seen = new Set<string>();
    for (const opt of group.options) {
      if (seen.has(opt.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Trùng mã lựa chọn "${opt.id}" trong nhóm "${group.title}".`,
        });
      }
      seen.add(opt.id);
    }
  });

export const adminHistoryEssayUpdateSchema = z
  .object({
    title: z.string().trim().min(5).max(300),
    detailedMd: z.string().trim().min(30).max(15000),
    conciseMd: z.string().trim().min(20).max(10000),
    comparisonRows: z.array(historyComparisonRowSchema).min(1).max(30),
    recallGroups: z.array(historyRecallGroupSchema).min(1).max(10),
    recallEnabled: z.boolean(),
    status: z.enum(['draft', 'published'] as [EssayStatus, ...EssayStatus[]]),
  })
  .superRefine((essay, ctx) => {
    const validCodes = new Set(essay.comparisonRows.map((r) => r.code));
    for (const group of essay.recallGroups) {
      for (const opt of group.options) {
        if (opt.isCorrect && opt.sourcePointCode && !validCodes.has(opt.sourcePointCode)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Mã luận điểm gốc "${opt.sourcePointCode}" của ý "${opt.id}" không có trong bảng đối chiếu.`,
          });
        }
        if (!opt.isCorrect && opt.sourcePointCode) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Ý gây nhiễu "${opt.id}" không được gắn mã luận điểm gốc.`,
          });
        }
      }
    }
  });

export const adminHistoryEssayToggleSchema = z.object({
  status: z.enum(['draft', 'published'] as [EssayStatus, ...EssayStatus[]]).optional(),
  recallEnabled: z.boolean().optional(),
});

export const historyRecallGradeBodySchema = z
  .object({
    mode: z.enum(['single_question', 'mixed_exam', 'mistake_review']),
    useRephrased: z.boolean().optional(),
    submissions: z
      .array(
        z.object({
          essayId: z.string().trim().min(2).max(60),
          groupId: z.string().trim().min(2).max(60),
          selectedIds: z.array(z.string().trim().min(1).max(60)).max(20),
        }),
      )
      .min(1)
      .max(20),
  })
  .superRefine((val, ctx) => {
    const seen = new Set<string>();
    for (const sub of val.submissions) {
      const key = `${sub.essayId}::${sub.groupId}`;
      if (seen.has(key)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Không được nộp trùng lặp cùng một nhóm ý trong một lượt.',
        });
        return;
      }
      seen.add(key);
    }
  });
