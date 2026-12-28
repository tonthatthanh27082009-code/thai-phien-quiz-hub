import type {
  ActiveAttemptResponse,
  AdminChemistryEssay,
  AdminFeedbackListResponse,
  AdminFeedbackStats,
  AdminHistoryEssay,
  AdminKnowledgeLesson,
  AdminLeaderboardPlayerSummary,
  AdminNotificationItem,
  AdminNotificationsListResponse,
  AdminNotificationStats,
  AnswerQuestionResponse,
  AnswersMap,
  AttemptSummary,
  ChemistryEssayDetail,
  ChemistryEssaySummary,
  ClientHistoryRecallGroup,
  DifficultyLevel,
  EssayStatus,
  EssayStepAnswer,
  EssayStepCheckResult,
  FeedbackCategory,
  FeedbackItem,
  FeedbackStatus,
  FeedbackSubject,
  FeedbackSubmitResponse,
  HistoryQuestionNumber,
  HistoryRecallGradeResponse,
  HistoryRecallMistakeSummary,
  HistoryRecallMode,
  ImportPreviewRow,
  KnowledgeChapter,
  KnowledgeHubResponse,
  KnowledgeImportance,
  KnowledgeLessonDetail,
  KnowledgeLessonVersion,
  KnowledgeStatus,
  LeaderboardEntry,
  LeaderboardPeriod,
  LessonId,
  LessonQuestionCounts,
  NotificationPriority,
  NotificationStatus,
  NotificationTarget,
  PlayerSession,
  Question,
  QuestionSource,
  QuestionType,
  QuestionTypeFilter,
  ReviewStatus,
  ScoringConfig,
  StudentHistoryEssayStudy,
  StudentNotificationItem,
  StudentNotificationsResponse,
  SubjectCounts,
  SubjectId,
  SubmittedAttemptResponse,
  UserAnswer,
} from '@shared/types';

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(init?.headers ?? {}),
    },
  });
  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }
  if (!res.ok) {
    const message =
      data && typeof data === 'object' && 'error' in data && typeof data.error === 'string'
        ? data.error
        : `Yêu cầu thất bại (${res.status}).`;
    throw new ApiError(res.status, message);
  }
  return data as T;
}

export interface SessionResponse {
  authenticated: boolean;
  player: PlayerSession | null;
  approvedQuestionCount: number;
  subjectCounts: SubjectCounts;
  knowledgeCounts: SubjectCounts;
  essayCounts?: SubjectCounts;
  scoringConfig: ScoringConfig;
}

export interface AdminKnowledgeResponse {
  subject: SubjectId | 'all';
  chapters: KnowledgeChapter[];
  lessons: AdminKnowledgeLesson[];
  publishedCounts: SubjectCounts;
}

export interface MyAttemptsResponse {
  activeAttempt: AttemptSummary | null;
  recentAttempts: AttemptSummary[];
  approvedQuestionCount: number;
  subjectCounts: SubjectCounts;
  subjectTypeCounts?: Record<SubjectId, LessonQuestionCounts>;
  subjectLessonCounts?: Record<SubjectId, Record<string, LessonQuestionCounts>>;
  scoringConfig: ScoringConfig;
}

export interface LeaderboardResponse {
  period: LeaderboardPeriod;
  subject: SubjectId | 'all';
  entries: LeaderboardEntry[];
  scoringConfig: ScoringConfig;
}

export interface BankStats {
  totalActive: number;
  approvedTotal: number;
  needsReviewTotal: number;
  approvedMcq: number;
  approvedTrueFalse: number;
  approvedShortAnswer?: number;
  subjectCounts: SubjectCounts;
  byLesson: Record<
    string,
    { approved: number; mcq: number; trueFalse: number; shortAnswer?: number; needsReview: number }
  >;
  byDifficulty: Record<DifficultyLevel, number>;
  bySource: Record<QuestionSource, number>;
}

export interface AdminQuestionsResponse {
  questions: Question[];
  stats: BankStats;
  usage: { players: number; submittedAttempts: number };
}

export interface AdminLeaderboardResponse {
  subject: SubjectId | 'all';
  entries: LeaderboardEntry[];
  players: AdminLeaderboardPlayerSummary[];
  usage: { players: number; submittedAttempts: number };
}

export interface ImportPreviewResponse {
  total: number;
  createCount: number;
  updateCount: number;
  errorCount: number;
  rows: ImportPreviewRow[];
}

export interface ImportCommitResponse {
  created: number;
  updated: number;
  skippedErrors: number;
  stats: BankStats;
}

export const api = {
  getSession: () => requestJson<SessionResponse>('/api/session'),

  loginPlayer: (accessCode: string, displayName: string, forceNewPlayer = false) =>
    requestJson<SessionResponse>('/api/session', {
      method: 'POST',
      body: JSON.stringify({ accessCode, displayName, forceNewPlayer }),
    }),

  logoutPlayer: () => requestJson<{ ok: true }>('/api/session/logout', { method: 'POST' }),

  getMyAttempts: () => requestJson<MyAttemptsResponse>('/api/attempts/me'),

  createAttempt: (
    subject: SubjectId,
    questionCount: number,
    options?: {
      lesson?: LessonId | null;
      questionType?: QuestionTypeFilter;
      knowledgeLessonId?: string | null;
    },
  ) =>
    requestJson<ActiveAttemptResponse>('/api/attempts', {
      method: 'POST',
      body: JSON.stringify({
        subject,
        questionCount,
        ...(options?.lesson ? { lesson: options.lesson } : {}),
        ...(options?.questionType ? { questionType: options.questionType } : {}),
        ...(options?.knowledgeLessonId ? { knowledgeLessonId: options.knowledgeLessonId } : {}),
      }),
    }),

  getAttempt: (attemptId: string) =>
    requestJson<ActiveAttemptResponse | SubmittedAttemptResponse>(`/api/attempts/${attemptId}`),

  saveProgress: (attemptId: string, answers: AnswersMap) =>
    requestJson<{ status: 'ok'; answeredCount: number; updatedAt: string }>(
      `/api/attempts/${attemptId}/progress`,
      {
        method: 'PATCH',
        body: JSON.stringify({ answers }),
      },
    ),

  answerQuestion: (attemptId: string, questionId: string, answer: UserAnswer) =>
    requestJson<AnswerQuestionResponse>(`/api/attempts/${attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ questionId, answer }),
    }),

  abandonAttempt: (attemptId: string) =>
    requestJson<{ ok: true }>(`/api/attempts/${attemptId}/abandon`, { method: 'POST' }),

  submitAttempt: (attemptId: string) =>
    requestJson<SubmittedAttemptResponse>(`/api/attempts/${attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({}),
    }),

  getLeaderboard: (period: LeaderboardPeriod, subject: SubjectId | 'all' = 'all') =>
    requestJson<LeaderboardResponse>(
      `/api/leaderboard?period=${encodeURIComponent(period)}&subject=${encodeURIComponent(subject)}`,
    ),

  // Student Knowledge Hub
  getKnowledgeHub: (subject: SubjectId) =>
    requestJson<KnowledgeHubResponse>(`/api/knowledge?subject=${encodeURIComponent(subject)}`),

  getKnowledgeLesson: (lessonId: string) =>
    requestJson<{ lesson: KnowledgeLessonDetail }>(
      `/api/knowledge/lessons/${encodeURIComponent(lessonId)}`,
    ),

  updateLessonProgress: (
    lessonId: string,
    patch: { isCompleted?: boolean; isBookmarked?: boolean },
  ) =>
    requestJson<{ lessonId: string; isCompleted: boolean; isBookmarked: boolean }>(
      `/api/knowledge/lessons/${encodeURIComponent(lessonId)}/progress`,
      {
        method: 'PATCH',
        body: JSON.stringify(patch),
      },
    ),

  // Admin
  getAdminSession: () => requestJson<{ authenticated: boolean }>('/api/admin/session'),

  loginAdmin: (password: string) =>
    requestJson<{ authenticated: boolean }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),

  logoutAdmin: () => requestJson<{ ok: true }>('/api/admin/logout', { method: 'POST' }),

  getAdminQuestions: (params: {
    subject?: SubjectId | 'all';
    lesson?: LessonId | 'all';
    questionType?: QuestionType | 'all';
    difficulty?: DifficultyLevel | 'all';
    source?: QuestionSource | 'all';
    reviewStatus?: ReviewStatus | 'all';
    search?: string;
  }) => {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v && v !== 'all') qs.set(k, v);
    }
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return requestJson<AdminQuestionsResponse>(`/api/admin/questions${suffix}`);
  },

  createQuestion: (payload: Record<string, unknown>) =>
    requestJson<{ question: Question; stats: BankStats }>('/api/admin/questions', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateQuestion: (id: string, payload: Record<string, unknown>) =>
    requestJson<{ question: Question; stats: BankStats }>(
      `/api/admin/questions/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      },
    ),

  bulkReviewQuestions: (
    payload: { ids: string[]; reviewStatus: ReviewStatus; reviewNote?: string | null },
    subject: SubjectId | 'all' = 'all',
  ) =>
    requestJson<{
      ok: true;
      updatedCount: number;
      updatedIds: string[];
      stats: BankStats;
    }>(`/api/admin/questions/bulk-review?subject=${encodeURIComponent(subject)}`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteQuestion: (id: string) =>
    requestJson<{ ok: true; stats: BankStats }>(
      `/api/admin/questions/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    ),

  previewImport: (file: File, defaultSubject: SubjectId = 'lich-su-12') => {
    const form = new FormData();
    form.append('file', file);
    form.append('defaultSubject', defaultSubject);
    return requestJson<ImportPreviewResponse>('/api/admin/questions/import/preview', {
      method: 'POST',
      body: form,
    });
  },

  commitImport: (file: File, defaultSubject: SubjectId = 'lich-su-12') => {
    const form = new FormData();
    form.append('file', file);
    form.append('defaultSubject', defaultSubject);
    return requestJson<ImportCommitResponse>('/api/admin/questions/import/commit', {
      method: 'POST',
      body: form,
    });
  },

  getAdminLeaderboard: (params: { subject?: SubjectId | 'all'; search?: string }) => {
    const qs = new URLSearchParams();
    if (params.subject && params.subject !== 'all') qs.set('subject', params.subject);
    if (params.search && params.search.trim()) qs.set('search', params.search.trim());
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return requestJson<AdminLeaderboardResponse>(`/api/admin/leaderboard${suffix}`);
  },

  deleteLeaderboardAttempt: (attemptId: string) =>
    requestJson<{ ok: true; deletedCount: number; usage: { players: number; submittedAttempts: number } }>(
      `/api/admin/leaderboard/attempts/${encodeURIComponent(attemptId)}`,
      { method: 'DELETE' },
    ),

  deletePlayerLeaderboard: (playerId: string, subject: SubjectId | 'all' = 'all') =>
    requestJson<{
      ok: true;
      deletedCount: number;
      playerId: string;
      subject: SubjectId | 'all';
      usage: { players: number; submittedAttempts: number };
    }>(
      `/api/admin/leaderboard/players/${encodeURIComponent(playerId)}?subject=${encodeURIComponent(subject)}`,
      { method: 'DELETE' },
    ),

  getAdminSettings: () =>
    requestJson<{
      scoringConfig: ScoringConfig;
      stats: BankStats;
      usage: { players: number; submittedAttempts: number };
    }>('/api/admin/settings'),

  // Admin Knowledge CMS
  getAdminKnowledge: (subject: SubjectId | 'all' = 'all') =>
    requestJson<AdminKnowledgeResponse>(
      `/api/admin/knowledge?subject=${encodeURIComponent(subject)}`,
    ),

  createKnowledgeChapter: (payload: {
    subject: SubjectId;
    title: string;
    description: string;
    sortOrder?: number;
  }) =>
    requestJson<{ chapter: KnowledgeChapter }>('/api/admin/knowledge/chapters', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateKnowledgeChapter: (
    chapterId: string,
    payload: { subject: SubjectId; title: string; description: string; sortOrder: number },
  ) =>
    requestJson<{ chapter: KnowledgeChapter }>(
      `/api/admin/knowledge/chapters/${encodeURIComponent(chapterId)}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      },
    ),

  deleteKnowledgeChapter: (chapterId: string) =>
    requestJson<{ ok: true }>(`/api/admin/knowledge/chapters/${encodeURIComponent(chapterId)}`, {
      method: 'DELETE',
    }),

  createKnowledgeLesson: (payload: {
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
  }) =>
    requestJson<{ lesson: AdminKnowledgeLesson }>('/api/admin/knowledge/lessons', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateKnowledgeLesson: (
    lessonId: string,
    payload: {
      subject: SubjectId;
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
  ) =>
    requestJson<{ lesson: AdminKnowledgeLesson }>(
      `/api/admin/knowledge/lessons/${encodeURIComponent(lessonId)}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      },
    ),

  changeKnowledgeLessonStatus: (
    lessonId: string,
    payload: { status: KnowledgeStatus; changeNote?: string; unpublish?: boolean },
  ) =>
    requestJson<{ lesson: AdminKnowledgeLesson }>(
      `/api/admin/knowledge/lessons/${encodeURIComponent(lessonId)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
    ),

  getKnowledgeLessonVersions: (lessonId: string) =>
    requestJson<{ lesson: AdminKnowledgeLesson; versions: KnowledgeLessonVersion[] }>(
      `/api/admin/knowledge/lessons/${encodeURIComponent(lessonId)}/versions`,
    ),

  restoreKnowledgeLessonVersion: (lessonId: string, versionId: string) =>
    requestJson<{ lesson: AdminKnowledgeLesson }>(
      `/api/admin/knowledge/lessons/${encodeURIComponent(lessonId)}/versions/${encodeURIComponent(versionId)}/restore`,
      { method: 'POST' },
    ),

  reorderKnowledgeLessons: (items: Array<{ id: string; sortOrder: number; chapterId?: string }>) =>
    requestJson<{ ok: true }>('/api/admin/knowledge/lessons/reorder', {
      method: 'POST',
      body: JSON.stringify({ items }),
    }),

  deleteKnowledgeLesson: (lessonId: string) =>
    requestJson<{ ok: true }>(`/api/admin/knowledge/lessons/${encodeURIComponent(lessonId)}`, {
      method: 'DELETE',
    }),

  updateAdminSettings: (payload: {
    scoringConfig?: ScoringConfig;
    newAccessCode?: string;
    currentAdminPassword?: string;
    newAdminPassword?: string;
  }) =>
    requestJson<{
      ok: true;
      scoringConfig: ScoringConfig;
      accessCodeUpdated: boolean;
      adminPasswordUpdated: boolean;
    }>('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  // Student Feedback
  submitFeedback: (payload: {
    category: FeedbackCategory;
    subject: FeedbackSubject;
    title: string;
    content: string;
    driveUrl?: string | null;
  }) =>
    requestJson<FeedbackSubmitResponse>('/api/feedback', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Admin Student Feedback Management
  getAdminFeedbackStats: () =>
    requestJson<{ stats: AdminFeedbackStats }>('/api/admin/feedback/stats'),

  getAdminFeedback: (params: {
    subject?: FeedbackSubject | 'all';
    category?: FeedbackCategory | 'all';
    status?: FeedbackStatus | 'all';
    search?: string;
  }) => {
    const qs = new URLSearchParams();
    if (params.subject && params.subject !== 'all') qs.set('subject', params.subject);
    if (params.category && params.category !== 'all') qs.set('category', params.category);
    if (params.status && params.status !== 'all') qs.set('status', params.status);
    if (params.search && params.search.trim()) qs.set('search', params.search.trim());
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return requestJson<AdminFeedbackListResponse>(`/api/admin/feedback${suffix}`);
  },

  getAdminFeedbackDetail: (id: string) =>
    requestJson<{ item: FeedbackItem }>(`/api/admin/feedback/${encodeURIComponent(id)}`),

  updateAdminFeedbackStatus: (id: string, status: FeedbackStatus) =>
    requestJson<{ item: FeedbackItem; stats: AdminFeedbackStats }>(
      `/api/admin/feedback/${encodeURIComponent(id)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      },
    ),

  deleteAdminFeedback: (id: string) =>
    requestJson<{ ok: true; stats: AdminFeedbackStats }>(
      `/api/admin/feedback/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    ),

  // Student Notifications
  getStudentNotifications: (limit = 50) =>
    requestJson<StudentNotificationsResponse>(`/api/notifications?limit=${limit}`),

  getUnreadNotificationCount: () =>
    requestJson<{ unreadCount: number }>('/api/notifications/unread-count'),

  getStudentNotificationDetail: (id: string) =>
    requestJson<{ notification: StudentNotificationItem }>(
      `/api/notifications/${encodeURIComponent(id)}`,
    ),

  markNotificationRead: (id: string) =>
    requestJson<{ ok: true; readAt: string; unreadCount: number }>(
      `/api/notifications/${encodeURIComponent(id)}/read`,
      { method: 'POST' },
    ),

  markAllNotificationsRead: () =>
    requestJson<{ ok: true; markedCount: number; unreadCount: number }>(
      '/api/notifications/read-all',
      { method: 'POST' },
    ),

  // Admin Notifications Management
  getAdminNotificationStats: () =>
    requestJson<{ stats: AdminNotificationStats }>('/api/admin/notifications/stats'),

  getAdminNotifications: (params: {
    search?: string;
    priority?: NotificationPriority | 'all';
    status?: NotificationStatus | 'all';
    target?: NotificationTarget | 'all';
  }) => {
    const qs = new URLSearchParams();
    if (params.search && params.search.trim()) qs.set('search', params.search.trim());
    if (params.priority && params.priority !== 'all') qs.set('priority', params.priority);
    if (params.status && params.status !== 'all') qs.set('status', params.status);
    if (params.target && params.target !== 'all') qs.set('target', params.target);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return requestJson<AdminNotificationsListResponse>(`/api/admin/notifications${suffix}`);
  },

  createAdminNotification: (payload: {
    title: string;
    content: string;
    priority: NotificationPriority;
    target: NotificationTarget;
    status: NotificationStatus;
    isPinned: boolean;
  }) =>
    requestJson<{ notification: AdminNotificationItem; stats: AdminNotificationStats }>(
      '/api/admin/notifications',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    ),

  updateAdminNotification: (
    id: string,
    payload: {
      title: string;
      content: string;
      priority: NotificationPriority;
      target: NotificationTarget;
      status: NotificationStatus;
      isPinned: boolean;
    },
  ) =>
    requestJson<{ notification: AdminNotificationItem; stats: AdminNotificationStats }>(
      `/api/admin/notifications/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      },
    ),

  pinAdminNotification: (id: string, isPinned: boolean) =>
    requestJson<{ notification: AdminNotificationItem; stats: AdminNotificationStats }>(
      `/api/admin/notifications/${encodeURIComponent(id)}/pin`,
      {
        method: 'PATCH',
        body: JSON.stringify({ isPinned }),
      },
    ),

  deleteAdminNotification: (id: string) =>
    requestJson<{ ok: true; stats: AdminNotificationStats }>(
      `/api/admin/notifications/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    ),

  // Student Step-by-Step Essays (Chemistry 12)
  listEssays: (params?: { subject?: SubjectId; lesson?: LessonId | 'all' }) => {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.lesson && params.lesson !== 'all') qs.set('lesson', params.lesson);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return requestJson<{
      subject: SubjectId;
      essays: ChemistryEssaySummary[];
      stats: { totalEssays: number; completedEssays: number };
    }>(`/api/essays${suffix}`);
  },

  getEssayDetail: (essayId: string) =>
    requestJson<{ essay: ChemistryEssayDetail }>(`/api/essays/${encodeURIComponent(essayId)}`),

  checkEssayStep: (essayId: string, stepId: string, answer: EssayStepAnswer) =>
    requestJson<{
      result: EssayStepCheckResult;
      completedSteps: number;
      totalSteps: number;
      isCompleted: boolean;
    }>(`/api/essays/${encodeURIComponent(essayId)}/check-step`, {
      method: 'POST',
      body: JSON.stringify({ stepId, answer }),
    }),

  revealEssaySolution: (essayId: string) =>
    requestJson<{
      fullSolutionMd: string;
      stepSolutions: Record<string, { displayAnswer: string; explanationMd: string }>;
    }>(`/api/essays/${encodeURIComponent(essayId)}/reveal-solution`, { method: 'POST' }),

  resetEssayProgress: (essayId: string) =>
    requestJson<{ ok: true }>(`/api/essays/${encodeURIComponent(essayId)}/reset`, {
      method: 'POST',
    }),

  // Admin Step-by-Step Essays Management
  getAdminEssays: (params?: {
    subject?: SubjectId | 'all';
    lesson?: LessonId | 'all';
    status?: EssayStatus | 'all';
    search?: string;
  }) => {
    const qs = new URLSearchParams();
    if (params?.subject && params.subject !== 'all') qs.set('subject', params.subject);
    if (params?.lesson && params.lesson !== 'all') qs.set('lesson', params.lesson);
    if (params?.status && params.status !== 'all') qs.set('status', params.status);
    if (params?.search && params.search.trim()) qs.set('search', params.search.trim());
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return requestJson<{
      essays: AdminChemistryEssay[];
      stats: { total: number; published: number; draft: number };
    }>(`/api/admin/essays${suffix}`);
  },

  createAdminEssay: (payload: Record<string, unknown>) =>
    requestJson<{ essay: AdminChemistryEssay }>('/api/admin/essays', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateAdminEssay: (id: string, payload: Record<string, unknown>) =>
    requestJson<{ essay: AdminChemistryEssay }>(`/api/admin/essays/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteAdminEssay: (id: string) =>
    requestJson<{ ok: true }>(`/api/admin/essays/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  // Student History 12 Essays (Q2, Q3 & Q4) + Recall Practice
  getHistoryEssayStudy: () =>
    requestJson<{
      essays: StudentHistoryEssayStudy[];
      mistakeSummary: HistoryRecallMistakeSummary;
    }>('/api/history-recall/study'),

  getHistoryRecallPractice: (
    mode: HistoryRecallMode,
    questionNumber?: HistoryQuestionNumber,
    rephrased?: boolean,
  ) => {
    const qs = new URLSearchParams({ mode });
    if (questionNumber) qs.set('questionNumber', String(questionNumber));
    if (rephrased) qs.set('rephrased', '1');
    return requestJson<{
      mode: HistoryRecallMode;
      groups: ClientHistoryRecallGroup[];
      mistakeSummary: HistoryRecallMistakeSummary;
    }>(`/api/history-recall/practice?${qs.toString()}`);
  },

  gradeHistoryRecall: (
    mode: HistoryRecallMode,
    submissions: Array<{ essayId: string; groupId: string; selectedIds: string[] }>,
    useRephrased?: boolean,
  ) =>
    requestJson<HistoryRecallGradeResponse>('/api/history-recall/grade', {
      method: 'POST',
      body: JSON.stringify({
        mode,
        submissions,
        ...(useRephrased !== undefined ? { useRephrased } : {}),
      }),
    }),

  resetHistoryRecallMistakes: () =>
    requestJson<{ ok: true; mistakeSummary: HistoryRecallMistakeSummary }>(
      '/api/history-recall/mistakes/reset',
      { method: 'POST' },
    ),

  // Admin History 12 Essays (Q3 & Q4) + Recall Management
  getAdminHistoryRecall: () =>
    requestJson<{
      essays: AdminHistoryEssay[];
      stats: {
        total: number;
        published: number;
        draft: number;
        recallActive: number;
        recallConfigured: number;
      };
    }>('/api/admin/history-recall'),

  updateAdminHistoryRecall: (
    id: string,
    payload: {
      title: string;
      detailedMd: string;
      conciseMd: string;
      comparisonRows: AdminHistoryEssay['comparisonRows'];
      recallGroups: AdminHistoryEssay['recallGroups'];
      recallEnabled: boolean;
      status: EssayStatus;
    },
  ) =>
    requestJson<{ essay: AdminHistoryEssay }>(`/api/admin/history-recall/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  toggleAdminHistoryRecall: (
    id: string,
    payload: { status?: EssayStatus; recallEnabled?: boolean },
  ) =>
    requestJson<{ essay: AdminHistoryEssay }>(
      `/api/admin/history-recall/${encodeURIComponent(id)}/toggle`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
    ),
};
