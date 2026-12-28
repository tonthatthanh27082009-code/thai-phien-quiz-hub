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
  AttemptSummary,
  ChemistryEssayDetail,
  ChemistryEssaySummary,
  ClientHistoryRecallGroup,
  EssayStatus,
  EssayStepCheckResult,
  FeedbackCategory,
  FeedbackItem,
  FeedbackStatus,
  FeedbackSubject,
  HistoryQuestionNumber,
  HistoryRecallGradeResponse,
  HistoryRecallMistakeSummary,
  HistoryRecallMode,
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
  QuestionTypeFilter,
  ReviewStatus,
  ScoringConfig,
  StudentHistoryEssayStudy,
  StudentNotificationItem,
  StudentNotificationsResponse,
  SubjectCounts,
  SubjectId,
  SubmittedAttemptResponse,
} from '../shared/types.js';
import type { BankStats, QuestionFilter } from './db.js';

export type MaybePromise<T> = T | Promise<T>;

export interface QuizStoreLike {
  readonly driver: 'sqlite' | 'postgres';
  init(): Promise<void>;
  close(): MaybePromise<void>;

  // Settings
  getAccessCodeHash(): MaybePromise<string>;
  setAccessCode(newCode: string): MaybePromise<void>;
  getAdminPasswordHash(): MaybePromise<string>;
  setAdminPassword(newPassword: string): MaybePromise<void>;
  getScoringConfig(): MaybePromise<ScoringConfig>;
  setScoringConfig(config: ScoringConfig): MaybePromise<ScoringConfig>;

  // Players
  createPlayer(displayName: string): MaybePromise<PlayerSession>;
  getPlayer(playerId: string): MaybePromise<PlayerSession | null>;
  updatePlayerName(playerId: string, displayName: string): MaybePromise<PlayerSession | null>;
  touchPlayer(playerId: string): MaybePromise<void>;

  // Questions
  getApprovedQuestions(
    subject?: SubjectId,
    options?: { lesson?: LessonId | null; questionType?: QuestionTypeFilter },
  ): MaybePromise<Question[]>;
  getLessonQuestionCounts(subject: SubjectId): MaybePromise<Record<string, LessonQuestionCounts>>;
  getApprovedCount(subject?: SubjectId): MaybePromise<number>;
  getSubjectCounts(): MaybePromise<SubjectCounts>;
  getQuestionById(id: string, includeDeleted?: boolean): MaybePromise<Question | null>;
  listQuestions(filter?: QuestionFilter): MaybePromise<Question[]>;
  getAllActiveQuestionIds(): MaybePromise<Set<string>>;
  getBankStats(subject?: SubjectId | 'all'): MaybePromise<BankStats>;
  generateQuestionId(subject: SubjectId, lesson: LessonId): MaybePromise<string>;
  upsertQuestion(question: Question): MaybePromise<Question>;
  bulkUpsertQuestions(questions: Question[]): MaybePromise<{ created: number; updated: number }>;
  bulkUpdateQuestionReviewStatus(
    ids: string[],
    reviewStatus: ReviewStatus,
    reviewNote?: string | null,
  ): MaybePromise<{ updatedCount: number; updatedIds: string[] }>;
  softDeleteQuestion(id: string): MaybePromise<boolean>;

  // Attempts
  createAttempt(
    player: PlayerSession,
    subject: SubjectId,
    questionCount: number,
    options?: {
      lesson?: LessonId | null;
      questionType?: QuestionTypeFilter;
      knowledgeLessonId?: string | null;
    },
  ): MaybePromise<ActiveAttemptResponse>;
  getActiveAttemptForPlayer(playerId: string): MaybePromise<AttemptSummary | null>;
  getRecentSubmittedAttempts(playerId: string, limit?: number): MaybePromise<AttemptSummary[]>;
  getAttemptForOwner(
    attemptId: string,
    playerId: string,
  ): MaybePromise<
    | { kind: 'not_found' }
    | { kind: 'forbidden' }
    | { kind: 'abandoned' }
    | { kind: 'in_progress'; data: ActiveAttemptResponse }
    | { kind: 'submitted'; data: SubmittedAttemptResponse }
  >;
  answerQuestion(
    attemptId: string,
    playerId: string,
    questionId: string,
    rawAnswer: unknown,
  ): MaybePromise<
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
  >;
  saveAttemptProgress(
    attemptId: string,
    playerId: string,
    rawAnswers: Record<string, unknown>,
  ): MaybePromise<
    | { status: 'ok'; answeredCount: number; updatedAt: string }
    | { status: 'not_found' | 'forbidden' | 'closed' }
  >;
  abandonAttempt(attemptId: string, playerId: string): MaybePromise<boolean>;
  submitAttempt(
    attemptId: string,
    playerId: string,
  ): MaybePromise<
    | { status: 'ok'; data: SubmittedAttemptResponse }
    | { status: 'not_found' | 'forbidden' | 'already_submitted' | 'abandoned' | 'no_answers' }
  >;

  // Leaderboard & Usage
  getLeaderboard(
    period: LeaderboardPeriod,
    currentPlayerId: string | null,
    subject?: SubjectId | 'all',
    limit?: number,
  ): MaybePromise<LeaderboardEntry[]>;
  getAdminLeaderboard(filter: {
    subject?: SubjectId | 'all';
    search?: string;
    limit?: number;
  }): MaybePromise<{
    entries: LeaderboardEntry[];
    players: AdminLeaderboardPlayerSummary[];
  }>;
  deleteSubmittedAttempt(attemptId: string): MaybePromise<boolean>;
  deletePlayerLeaderboardAttempts(
    playerId: string,
    subject?: SubjectId | 'all',
  ): MaybePromise<number>;
  getTotalPlayersAndAttempts(): MaybePromise<{ players: number; submittedAttempts: number }>;

  // Knowledge Hub & Admin CMS
  getKnowledgeHub(subject: SubjectId, playerId?: string | null): MaybePromise<KnowledgeHubResponse>;
  getPublishedKnowledgeLesson(
    lessonId: string,
    playerId?: string | null,
  ): MaybePromise<KnowledgeLessonDetail | null>;
  updatePlayerLessonProgress(
    playerId: string,
    lessonId: string,
    patch: { isCompleted?: boolean; isBookmarked?: boolean },
  ): MaybePromise<{ lessonId: string; isCompleted: boolean; isBookmarked: boolean } | null>;
  getPublishedKnowledgeCounts(): MaybePromise<SubjectCounts>;
  listAdminKnowledge(subject?: SubjectId | 'all'): MaybePromise<{
    chapters: KnowledgeChapter[];
    lessons: AdminKnowledgeLesson[];
  }>;
  getAdminKnowledgeLesson(id: string): MaybePromise<AdminKnowledgeLesson | null>;
  createKnowledgeChapter(input: {
    id?: string;
    subject: SubjectId;
    title: string;
    description: string;
    sortOrder?: number;
  }): MaybePromise<KnowledgeChapter>;
  updateKnowledgeChapter(
    id: string,
    input: { title: string; description: string; sortOrder: number },
  ): MaybePromise<KnowledgeChapter | null>;
  deleteKnowledgeChapter(id: string): MaybePromise<{ ok: boolean; error?: string }>;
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
  }): MaybePromise<AdminKnowledgeLesson>;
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
  ): MaybePromise<AdminKnowledgeLesson | null>;
  changeKnowledgeLessonStatus(
    id: string,
    input: { status: KnowledgeStatus; changeNote?: string; unpublish?: boolean },
  ): MaybePromise<AdminKnowledgeLesson | null>;
  getKnowledgeLessonVersions(lessonId: string): MaybePromise<KnowledgeLessonVersion[]>;
  restoreKnowledgeLessonVersion(
    lessonId: string,
    versionId: string,
  ): MaybePromise<AdminKnowledgeLesson | null>;
  reorderKnowledgeLessons(
    items: Array<{ id: string; sortOrder: number; chapterId?: string }>,
  ): MaybePromise<void>;
  deleteKnowledgeLesson(id: string): MaybePromise<boolean>;

  // Student Feedback ("Đóng góp ý kiến")
  countRecentFeedbackByPlayer(playerId: string, sinceIso: string): MaybePromise<number>;
  createFeedback(input: {
    playerId: string;
    senderName: string;
    category: FeedbackCategory;
    subject: FeedbackSubject;
    title: string;
    content: string;
    driveUrl: string | null;
  }): MaybePromise<FeedbackItem>;
  listAdminFeedback(filter?: {
    subject?: FeedbackSubject | 'all';
    category?: FeedbackCategory | 'all';
    status?: FeedbackStatus | 'all';
    search?: string;
    limit?: number;
  }): MaybePromise<AdminFeedbackListResponse>;
  getFeedbackById(id: string): MaybePromise<FeedbackItem | null>;
  getFeedbackStats(): MaybePromise<AdminFeedbackStats>;
  updateFeedbackStatus(id: string, status: FeedbackStatus): MaybePromise<FeedbackItem | null>;
  deleteFeedback(id: string): MaybePromise<boolean>;

  // Notifications & Subject Activity
  recordPlayerSubjectActivity(playerId: string, subject: SubjectId): MaybePromise<void>;
  getPlayerEligibleNotificationTargets(playerId: string): MaybePromise<NotificationTarget[]>;
  listStudentNotifications(playerId: string, limit?: number): MaybePromise<StudentNotificationsResponse>;
  getStudentUnreadNotificationCount(playerId: string): MaybePromise<number>;
  getStudentNotificationDetail(
    playerId: string,
    notificationId: string,
  ): MaybePromise<StudentNotificationItem | null>;
  markNotificationRead(
    playerId: string,
    notificationId: string,
  ): MaybePromise<{ ok: true; readAt: string; unreadCount: number } | { ok: false }>;
  markAllNotificationsRead(
    playerId: string,
  ): MaybePromise<{ markedCount: number; unreadCount: number }>;

  listAdminNotifications(filter?: {
    search?: string;
    priority?: NotificationPriority | 'all';
    status?: NotificationStatus | 'all';
    target?: NotificationTarget | 'all';
    limit?: number;
  }): MaybePromise<AdminNotificationsListResponse>;
  getAdminNotificationById(id: string): MaybePromise<AdminNotificationItem | null>;
  getAdminNotificationStats(): MaybePromise<AdminNotificationStats>;
  createNotification(input: {
    title: string;
    content: string;
    priority: NotificationPriority;
    target: NotificationTarget;
    status: NotificationStatus;
    isPinned: boolean;
  }): MaybePromise<AdminNotificationItem>;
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
  ): MaybePromise<AdminNotificationItem | null>;
  setNotificationPinned(id: string, isPinned: boolean): MaybePromise<AdminNotificationItem | null>;
  deleteNotification(id: string): MaybePromise<boolean>;

  // Step-by-Step Essays (Chemistry 12)
  getEssayCounts(): MaybePromise<SubjectCounts>;
  listStudentEssays(
    playerId: string | null,
    filter?: { subject?: SubjectId; lesson?: LessonId | 'all' },
  ): MaybePromise<ChemistryEssaySummary[]>;
  getStudentEssayDetail(
    essayId: string,
    playerId: string | null,
  ): MaybePromise<ChemistryEssayDetail | null>;
  checkEssayStep(
    essayId: string,
    playerId: string,
    stepId: string,
    rawAnswer: unknown,
  ): MaybePromise<
    | {
        status: 'ok';
        result: EssayStepCheckResult;
        completedSteps: number;
        totalSteps: number;
        isCompleted: boolean;
      }
    | { status: 'not_found' | 'step_not_found' | 'invalid_answer' }
  >;
  revealEssaySolution(
    essayId: string,
    playerId: string,
  ): MaybePromise<{
    fullSolutionMd: string;
    stepSolutions: Record<string, { displayAnswer: string; explanationMd: string }>;
  } | null>;
  resetEssayProgress(essayId: string, playerId: string): MaybePromise<boolean>;
  listAdminEssays(filter?: {
    subject?: SubjectId | 'all';
    lesson?: LessonId | 'all';
    status?: EssayStatus | 'all';
    search?: string;
  }): MaybePromise<AdminChemistryEssay[]>;
  getAdminEssayById(id: string): MaybePromise<AdminChemistryEssay | null>;
  upsertAdminEssay(essay: AdminChemistryEssay): MaybePromise<AdminChemistryEssay>;
  deleteAdminEssay(id: string): MaybePromise<boolean>;

  // History 12 Essays (Q2, Q3 & Q4) + Recall Practice
  getStudentHistoryEssayStudy(playerId: string): MaybePromise<{
    essays: StudentHistoryEssayStudy[];
    mistakeSummary: HistoryRecallMistakeSummary;
  }>;
  getStudentHistoryRecallPractice(
    playerId: string,
    mode: HistoryRecallMode,
    questionNumber?: HistoryQuestionNumber,
    useRephrased?: boolean,
  ): MaybePromise<{
    mode: HistoryRecallMode;
    groups: ClientHistoryRecallGroup[];
    mistakeSummary: HistoryRecallMistakeSummary;
  }>;
  gradeStudentHistoryRecall(
    playerId: string,
    mode: HistoryRecallMode,
    submissions: Array<{ essayId: string; groupId: string; selectedIds: string[] }>,
    useRephrasedOverride?: boolean,
  ): MaybePromise<
    | { status: 'ok'; data: HistoryRecallGradeResponse }
    | { status: 'not_found' | 'disabled' | 'invalid_group' | 'invalid_option' }
  >;
  resetStudentHistoryRecallProgress(playerId: string): MaybePromise<boolean>;
  listAdminHistoryEssays(): MaybePromise<AdminHistoryEssay[]>;
  getAdminHistoryEssay(id: string): MaybePromise<AdminHistoryEssay | null>;
  upsertAdminHistoryEssay(essay: AdminHistoryEssay): MaybePromise<AdminHistoryEssay>;
}
