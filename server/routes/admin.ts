import { Router } from 'express';
import multer from 'multer';
import {
  ADMIN_COOKIE_NAME,
  buildCookieOptions,
  createRequireAdmin,
  isAdminRequest,
  signToken,
  verifySecret,
} from '../auth.js';
import type { QuestionFilter } from '../db.js';
import {
  exportQuestionsToCsv,
  exportQuestionsToXlsx,
  parseImportFile,
} from '../importExport.js';
import { createRateLimiter } from '../rateLimit.js';
import type { QuizStoreLike } from '../storeInterface.js';
import {
  normalizeSubjectId,
  parseSubjectFilter,
  type AdminChemistryEssay,
  type DifficultyLevel,
  type EssayStatus,
  type FeedbackCategory,
  type FeedbackStatus,
  type FeedbackSubject,
  type LessonId,
  type NotificationPriority,
  type NotificationStatus,
  type NotificationTarget,
  type QuestionSource,
  type QuestionType,
  type ReviewStatus,
} from '../../shared/types.js';
import {
  adminHistoryEssayToggleSchema,
  adminHistoryEssayUpdateSchema,
  adminLoginSchema,
  adminSettingsUpdateSchema,
  buildNormalizedQuestion,
  bulkReviewQuestionsSchema,
  essayPayloadSchema,
  FEEDBACK_CATEGORY_VALUES,
  FEEDBACK_STATUS_VALUES,
  FEEDBACK_SUBJECT_VALUES,
  feedbackStatusUpdateSchema,
  isValidLessonForSubject,
  knowledgeChapterSchema,
  knowledgeLessonPayloadSchema,
  knowledgeReorderSchema,
  knowledgeStatusChangeSchema,
  NOTIFICATION_PRIORITY_VALUES,
  NOTIFICATION_STATUS_VALUES,
  NOTIFICATION_TARGET_VALUES,
  notificationPayloadSchema,
  notificationPinSchema,
  questionPayloadSchema,
} from '../validation.js';

const ADMIN_SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

export function createAdminRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();
  const requireAdmin = createRequireAdmin(sessionSecret);
  const adminLoginLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 15,
    message: 'Thử đăng nhập quản trị quá nhiều lần. Vui lòng chờ 15 phút rồi thử lại.',
  });

  router.get('/session', (req, res) => {
    res.json({ authenticated: isAdminRequest(req, sessionSecret) });
  });

  router.post('/login', adminLoginLimiter, async (req, res) => {
    const parsed = adminLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Thiếu mật khẩu.' });
      return;
    }
    const adminHash = await store.getAdminPasswordHash();
    if (!verifySecret(parsed.data.password, adminHash)) {
      res.status(401).json({ error: 'Mật khẩu quản trị không chính xác.' });
      return;
    }
    const now = Date.now();
    const token = signToken(
      { role: 'admin', iat: now, exp: now + ADMIN_SESSION_TTL_MS },
      sessionSecret,
    );
    res.cookie(ADMIN_COOKIE_NAME, token, buildCookieOptions(ADMIN_SESSION_TTL_MS));
    res.json({ authenticated: true });
  });

  router.post('/logout', (_req, res) => {
    res.clearCookie(ADMIN_COOKIE_NAME, { path: '/' });
    res.json({ ok: true });
  });

  // Everything below strictly requires an authenticated admin session cookie.
  router.use(requireAdmin);

  router.get('/questions', async (req, res) => {
    const subject = parseSubjectFilter(String(req.query.subject ?? 'all'));
    const filter: QuestionFilter = {
      subject,
      lesson: (req.query.lesson as LessonId | 'all') || 'all',
      questionType: (req.query.questionType as QuestionType | 'all') || 'all',
      difficulty: (req.query.difficulty as DifficultyLevel | 'all') || 'all',
      source: (req.query.source as QuestionSource | 'all') || 'all',
      reviewStatus: (req.query.reviewStatus as ReviewStatus | 'all') || 'all',
      search: typeof req.query.search === 'string' ? req.query.search : '',
    };
    const [questions, stats, usage] = await Promise.all([
      store.listQuestions(filter),
      store.getBankStats(subject),
      store.getTotalPlayersAndAttempts(),
    ]);
    res.json({ questions, stats, usage });
  });

  router.post('/questions', async (req, res) => {
    const parsed = questionPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu câu hỏi không hợp lệ.',
        issues: parsed.error.issues,
      });
      return;
    }
    const id =
      parsed.data.id ??
      (await store.generateQuestionId(parsed.data.subject, parsed.data.lesson as LessonId));
    const existing = await store.getQuestionById(id, false);
    if (existing) {
      res.status(409).json({ error: `ID câu hỏi "${id}" đã tồn tại.` });
      return;
    }
    const now = new Date().toISOString();
    const question = buildNormalizedQuestion(parsed.data, id, { createdAt: now, updatedAt: now });
    const saved = await store.upsertQuestion(question);
    res.status(201).json({ question: saved, stats: await store.getBankStats(saved.subject) });
  });

  router.put('/questions/:id', async (req, res) => {
    const existing = await store.getQuestionById(req.params.id, false);
    if (!existing) {
      res.status(404).json({ error: 'Không tìm thấy câu hỏi cần cập nhật.' });
      return;
    }
    const parsed = questionPayloadSchema.safeParse({
      ...req.body,
      id: req.params.id,
      subject: req.body?.subject ?? existing.subject,
    });
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu cập nhật không hợp lệ.',
        issues: parsed.error.issues,
      });
      return;
    }
    const updated = buildNormalizedQuestion(parsed.data, req.params.id, {
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    });
    const saved = await store.upsertQuestion(updated);
    res.json({ question: saved, stats: await store.getBankStats(saved.subject) });
  });

  router.post('/questions/bulk-review', async (req, res) => {
    const parsed = bulkReviewQuestionsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Danh sách câu hỏi cần duyệt không hợp lệ.',
      });
      return;
    }
    const result = await store.bulkUpdateQuestionReviewStatus(
      parsed.data.ids,
      parsed.data.reviewStatus,
      parsed.data.reviewNote,
    );
    const subject = parseSubjectFilter(String(req.query.subject ?? 'all'));
    res.json({
      ok: true,
      ...result,
      stats: await store.getBankStats(subject),
    });
  });

  router.delete('/questions/:id', async (req, res) => {
    const existing = await store.getQuestionById(req.params.id, false);
    const deleted = await store.softDeleteQuestion(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Không tìm thấy câu hỏi cần xóa.' });
      return;
    }
    res.json({ ok: true, stats: await store.getBankStats(existing?.subject ?? 'all') });
  });

  router.post('/questions/import/preview', upload.single('file'), async (req, res) => {
    if (!req.file) {
      res.status(400).json({ error: 'Vui lòng chọn file JSON, CSV hoặc Excel (.xlsx).' });
      return;
    }
    const defaultSubject = normalizeSubjectId(
      String(req.body?.defaultSubject ?? req.query.subject ?? 'lich-su-12'),
    );
    try {
      const existingIds = await store.getAllActiveQuestionIds();
      const rows = await parseImportFile(
        req.file.originalname,
        req.file.buffer,
        existingIds,
        (subject, lesson) => store.generateQuestionId(subject, lesson),
        defaultSubject,
      );
      res.json({
        total: rows.length,
        createCount: rows.filter((r) => r.action === 'create').length,
        updateCount: rows.filter((r) => r.action === 'update').length,
        errorCount: rows.filter((r) => r.action === 'error').length,
        rows,
      });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Không thể đọc file nhập.',
      });
    }
  });

  router.post('/questions/import/commit', upload.single('file'), async (req, res) => {
    if (!req.file) {
      res.status(400).json({ error: 'Vui lòng chọn file JSON, CSV hoặc Excel (.xlsx).' });
      return;
    }
    const defaultSubject = normalizeSubjectId(
      String(req.body?.defaultSubject ?? req.query.subject ?? 'lich-su-12'),
    );
    try {
      const existingIds = await store.getAllActiveQuestionIds();
      const rows = await parseImportFile(
        req.file.originalname,
        req.file.buffer,
        existingIds,
        (subject, lesson) => store.generateQuestionId(subject, lesson),
        defaultSubject,
      );
      const validQuestions = rows
        .filter((r) => r.action !== 'error' && r.question)
        .map((r) => r.question!);
      const errorCount = rows.filter((r) => r.action === 'error').length;
      if (validQuestions.length === 0) {
        res.status(400).json({ error: 'Không có dòng câu hỏi hợp lệ nào để nhập.' });
        return;
      }
      const summary = await store.bulkUpsertQuestions(validQuestions);
      res.json({
        ...summary,
        skippedErrors: errorCount,
        stats: await store.getBankStats('all'),
      });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Nhập câu hỏi thất bại.',
      });
    }
  });

  router.get('/questions/export', async (req, res) => {
    const format = String(req.query.format ?? 'json').toLowerCase();
    const subject = parseSubjectFilter(String(req.query.subject ?? 'all'));
    const reviewStatus = (req.query.reviewStatus as ReviewStatus | 'all') || 'all';
    const questions = await store.listQuestions({ subject, reviewStatus });
    const stamp = new Date().toISOString().slice(0, 10);
    const filePrefix = subject === 'all' ? 'thai-phien-quiz-hub' : subject;

    if (format === 'csv') {
      const csv = exportQuestionsToCsv(questions);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${filePrefix}-${stamp}.csv"`);
      res.send(csv);
      return;
    }
    if (format === 'xlsx') {
      const buf = await exportQuestionsToXlsx(questions);
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      res.setHeader('Content-Disposition', `attachment; filename="${filePrefix}-${stamp}.xlsx"`);
      res.send(buf);
      return;
    }
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filePrefix}-${stamp}.json"`);
    res.send(`${JSON.stringify(questions, null, 2)}\n`);
  });

  // ==================== ADMIN LEADERBOARD MANAGEMENT ====================
  router.get('/leaderboard', async (req, res) => {
    const subject = parseSubjectFilter(String(req.query.subject ?? 'all'));
    const search = typeof req.query.search === 'string' ? req.query.search : '';
    const [data, usage] = await Promise.all([
      store.getAdminLeaderboard({ subject, search }),
      store.getTotalPlayersAndAttempts(),
    ]);
    res.json({ subject, ...data, usage });
  });

  router.delete('/leaderboard/attempts/:attemptId', async (req, res) => {
    const deleted = await store.deleteSubmittedAttempt(req.params.attemptId);
    if (!deleted) {
      res.status(404).json({ error: 'Không tìm thấy lượt chơi này trên bảng xếp hạng.' });
      return;
    }
    res.json({
      ok: true,
      deletedCount: 1,
      usage: await store.getTotalPlayersAndAttempts(),
    });
  });

  router.delete('/leaderboard/players/:playerId', async (req, res) => {
    const subject = parseSubjectFilter(String(req.query.subject ?? 'all'));
    const deletedCount = await store.deletePlayerLeaderboardAttempts(req.params.playerId, subject);
    if (deletedCount === 0) {
      res.status(404).json({
        error: 'Người chơi này không có thành tích nào khớp phạm vi cần xóa trên bảng xếp hạng.',
      });
      return;
    }
    res.json({
      ok: true,
      deletedCount,
      playerId: req.params.playerId,
      subject,
      usage: await store.getTotalPlayersAndAttempts(),
    });
  });

  // ==================== ADMIN KNOWLEDGE CMS ====================
  router.get('/knowledge', async (req, res) => {
    const subject = parseSubjectFilter(String(req.query.subject ?? 'all'));
    const [data, publishedCounts] = await Promise.all([
      store.listAdminKnowledge(subject),
      store.getPublishedKnowledgeCounts(),
    ]);
    res.json({ subject, ...data, publishedCounts });
  });

  router.post('/knowledge/chapters', async (req, res) => {
    const parsed = knowledgeChapterSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Thông tin chương không hợp lệ.' });
      return;
    }
    try {
      const chapter = await store.createKnowledgeChapter(parsed.data);
      res.status(201).json({ chapter });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Không thể tạo chương mới.',
      });
    }
  });

  router.put('/knowledge/chapters/:chapterId', async (req, res) => {
    const parsed = knowledgeChapterSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Thông tin chương không hợp lệ.' });
      return;
    }
    const updated = await store.updateKnowledgeChapter(req.params.chapterId, {
      title: parsed.data.title,
      description: parsed.data.description,
      sortOrder: parsed.data.sortOrder,
    });
    if (!updated) {
      res.status(404).json({ error: 'Không tìm thấy chương/chủ đề.' });
      return;
    }
    res.json({ chapter: updated });
  });

  router.delete('/knowledge/chapters/:chapterId', async (req, res) => {
    const outcome = await store.deleteKnowledgeChapter(req.params.chapterId);
    if (!outcome.ok) {
      res.status(400).json({ error: outcome.error });
      return;
    }
    res.json({ ok: true });
  });

  router.post('/knowledge/lessons', async (req, res) => {
    const parsed = knowledgeLessonPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Dữ liệu bài học không hợp lệ.' });
      return;
    }
    try {
      const lesson = await store.createKnowledgeLesson({
        id: parsed.data.id,
        subject: parsed.data.subject,
        chapterId: parsed.data.chapterId,
        lessonKey: parsed.data.lessonKey as LessonId | null,
        title: parsed.data.title,
        summary: parsed.data.summary,
        importance: parsed.data.importance,
        sourceNote: parsed.data.sourceNote,
        sortOrder: parsed.data.sortOrder,
        contentMd: parsed.data.contentMd,
        status: parsed.data.status ?? 'draft',
        changeNote: parsed.data.changeNote,
      });
      res.status(201).json({ lesson });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Không thể tạo bài học mới.',
      });
    }
  });

  router.put('/knowledge/lessons/:lessonId', async (req, res) => {
    const parsed = knowledgeLessonPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Dữ liệu bài học không hợp lệ.' });
      return;
    }
    try {
      const updated = await store.updateKnowledgeLesson(req.params.lessonId, {
        chapterId: parsed.data.chapterId,
        lessonKey: parsed.data.lessonKey as LessonId | null,
        title: parsed.data.title,
        summary: parsed.data.summary,
        importance: parsed.data.importance,
        sourceNote: parsed.data.sourceNote,
        sortOrder: parsed.data.sortOrder,
        contentMd: parsed.data.contentMd,
        changeNote: parsed.data.changeNote,
      });
      if (!updated) {
        res.status(404).json({ error: 'Không tìm thấy bài học cần cập nhật.' });
        return;
      }
      res.json({ lesson: updated });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Không thể cập nhật bài học.',
      });
    }
  });

  router.patch('/knowledge/lessons/:lessonId/status', async (req, res) => {
    const parsed = knowledgeStatusChangeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Trạng thái không hợp lệ.' });
      return;
    }
    const updated = await store.changeKnowledgeLessonStatus(req.params.lessonId, parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'Không tìm thấy bài học.' });
      return;
    }
    res.json({ lesson: updated });
  });

  router.get('/knowledge/lessons/:lessonId/versions', async (req, res) => {
    const lesson = await store.getAdminKnowledgeLesson(req.params.lessonId);
    if (!lesson) {
      res.status(404).json({ error: 'Không tìm thấy bài học.' });
      return;
    }
    const versions = await store.getKnowledgeLessonVersions(req.params.lessonId);
    res.json({ lesson, versions });
  });

  router.post('/knowledge/lessons/:lessonId/versions/:versionId/restore', async (req, res) => {
    const restored = await store.restoreKnowledgeLessonVersion(
      req.params.lessonId,
      req.params.versionId,
    );
    if (!restored) {
      res.status(404).json({ error: 'Không tìm thấy bài học hoặc phiên bản cần khôi phục.' });
      return;
    }
    res.json({ lesson: restored });
  });

  router.post('/knowledge/lessons/reorder', async (req, res) => {
    const parsed = knowledgeReorderSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Danh sách sắp xếp không hợp lệ.' });
      return;
    }
    await store.reorderKnowledgeLessons(parsed.data.items);
    res.json({ ok: true });
  });

  router.delete('/knowledge/lessons/:lessonId', async (req, res) => {
    const deleted = await store.deleteKnowledgeLesson(req.params.lessonId);
    if (!deleted) {
      res.status(404).json({ error: 'Không tìm thấy bài học cần xóa.' });
      return;
    }
    res.json({ ok: true });
  });

  // ==================== ADMIN STUDENT FEEDBACK ====================
  router.get('/feedback/stats', async (_req, res) => {
    const stats = await store.getFeedbackStats();
    res.json({ stats });
  });

  router.get('/feedback', async (req, res) => {
    const rawSubject = String(req.query.subject ?? 'all');
    const subject: FeedbackSubject | 'all' = (FEEDBACK_SUBJECT_VALUES as readonly string[]).includes(
      rawSubject,
    )
      ? (rawSubject as FeedbackSubject)
      : 'all';

    const rawCategory = String(req.query.category ?? 'all');
    const category: FeedbackCategory | 'all' = (
      FEEDBACK_CATEGORY_VALUES as readonly string[]
    ).includes(rawCategory)
      ? (rawCategory as FeedbackCategory)
      : 'all';

    const rawStatus = String(req.query.status ?? 'all');
    const status: FeedbackStatus | 'all' = (FEEDBACK_STATUS_VALUES as readonly string[]).includes(
      rawStatus,
    )
      ? (rawStatus as FeedbackStatus)
      : 'all';

    const search = typeof req.query.search === 'string' ? req.query.search.slice(0, 120) : '';
    const data = await store.listAdminFeedback({ subject, category, status, search });
    res.json(data);
  });

  router.get('/feedback/:id', async (req, res) => {
    const item = await store.getFeedbackById(req.params.id);
    if (!item) {
      res.status(404).json({ error: 'Không tìm thấy đóng góp yêu cầu.' });
      return;
    }
    res.json({ item });
  });

  router.patch('/feedback/:id/status', async (req, res) => {
    const parsed = feedbackStatusUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Trạng thái không hợp lệ.' });
      return;
    }
    const updated = await store.updateFeedbackStatus(req.params.id, parsed.data.status);
    if (!updated) {
      res.status(404).json({ error: 'Không tìm thấy đóng góp cần cập nhật.' });
      return;
    }
    const stats = await store.getFeedbackStats();
    res.json({ item: updated, stats });
  });

  router.delete('/feedback/:id', async (req, res) => {
    const deleted = await store.deleteFeedback(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Không tìm thấy đóng góp cần xóa.' });
      return;
    }
    const stats = await store.getFeedbackStats();
    res.json({ ok: true, stats });
  });

  // ==================== ADMIN NOTIFICATIONS MANAGEMENT ====================
  router.get('/notifications/stats', async (_req, res) => {
    const stats = await store.getAdminNotificationStats();
    res.json({ stats });
  });

  router.get('/notifications', async (req, res) => {
    const rawPriority = String(req.query.priority ?? 'all');
    const priority: NotificationPriority | 'all' = (
      NOTIFICATION_PRIORITY_VALUES as readonly string[]
    ).includes(rawPriority)
      ? (rawPriority as NotificationPriority)
      : 'all';

    const rawStatus = String(req.query.status ?? 'all');
    const status: NotificationStatus | 'all' = (
      NOTIFICATION_STATUS_VALUES as readonly string[]
    ).includes(rawStatus)
      ? (rawStatus as NotificationStatus)
      : 'all';

    const rawTarget = String(req.query.target ?? 'all');
    const target: NotificationTarget | 'all' = (
      NOTIFICATION_TARGET_VALUES as readonly string[]
    ).includes(rawTarget)
      ? (rawTarget as NotificationTarget)
      : 'all';

    const search = typeof req.query.search === 'string' ? req.query.search.slice(0, 120) : '';
    const data = await store.listAdminNotifications({ search, priority, status, target });
    res.json(data);
  });

  router.post('/notifications', async (req, res) => {
    const parsed = notificationPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu thông báo không hợp lệ.',
      });
      return;
    }
    const notification = await store.createNotification(parsed.data);
    const stats = await store.getAdminNotificationStats();
    res.status(201).json({ notification, stats });
  });

  router.put('/notifications/:id', async (req, res) => {
    const parsed = notificationPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu cập nhật thông báo không hợp lệ.',
      });
      return;
    }
    const notification = await store.updateNotification(req.params.id, parsed.data);
    if (!notification) {
      res.status(404).json({ error: 'Không tìm thấy thông báo cần chỉnh sửa.' });
      return;
    }
    const stats = await store.getAdminNotificationStats();
    res.json({ notification, stats });
  });

  router.patch('/notifications/:id/pin', async (req, res) => {
    const parsed = notificationPinSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Giá trị trạng thái ghim không hợp lệ.' });
      return;
    }
    const notification = await store.setNotificationPinned(req.params.id, parsed.data.isPinned);
    if (!notification) {
      res.status(404).json({ error: 'Không tìm thấy thông báo.' });
      return;
    }
    const stats = await store.getAdminNotificationStats();
    res.json({ notification, stats });
  });

  router.delete('/notifications/:id', async (req, res) => {
    const deleted = await store.deleteNotification(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Không tìm thấy thông báo cần xóa.' });
      return;
    }
    const stats = await store.getAdminNotificationStats();
    res.json({ ok: true, stats });
  });

  // ==================== ADMIN STEP-BY-STEP & SELF-CHECK ESSAYS (CHEMISTRY 12 & BIOLOGY 12 ONLY) ====================
  router.get('/essays', async (req, res) => {
    const rawSubject = String(req.query.subject ?? 'hoa-hoc-12');
    const subject = rawSubject === 'sinh-hoc-12' ? ('sinh-hoc-12' as const) : ('hoa-hoc-12' as const);
    const rawLesson = String(req.query.lesson ?? 'all');
    const lesson: LessonId | 'all' =
      rawLesson !== 'all' && isValidLessonForSubject(subject, rawLesson)
        ? (rawLesson as LessonId)
        : 'all';
    const rawStatus = String(req.query.status ?? 'all');
    const status: EssayStatus | 'all' =
      rawStatus === 'draft' || rawStatus === 'published' ? rawStatus : 'all';
    const search = typeof req.query.search === 'string' ? req.query.search.slice(0, 120) : '';
    const essays = await store.listAdminEssays({ subject, lesson, status, search });
    res.json({
      subject,
      essays,
      stats: {
        total: essays.length,
        published: essays.filter((e) => e.status === 'published').length,
        draft: essays.filter((e) => e.status === 'draft').length,
      },
    });
  });

  router.post('/essays', async (req, res) => {
    const parsed = essayPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu bài tự luận không hợp lệ.',
        issues: parsed.error.issues,
      });
      return;
    }
    if (parsed.data.subject !== 'hoa-hoc-12' && parsed.data.subject !== 'sinh-hoc-12') {
      res.status(400).json({
        error:
          'Endpoint quản lý tự luận này chỉ hỗ trợ môn Hóa học 12 (hoa-hoc-12) và Sinh học 12 (sinh-hoc-12).',
      });
      return;
    }
    const essaySubject = parsed.data.subject;
    if (!isValidLessonForSubject(essaySubject, parsed.data.lesson)) {
      res.status(400).json({ error: `Bài học không khớp môn ${essaySubject}.` });
      return;
    }
    const now = new Date().toISOString();
    const idPrefix = essaySubject === 'sinh-hoc-12' ? 'SH12-TL-' : 'HH12-TL-';
    const id = parsed.data.id ?? `${idPrefix}${Date.now().toString(36).toUpperCase()}`;
    const [existingStandard, existingHistory] = await Promise.all([
      store.getAdminEssayById(id),
      store.getAdminHistoryEssay(id),
    ]);
    if (existingStandard || existingHistory) {
      res.status(409).json({ error: `ID bài tự luận "${id}" đã tồn tại.` });
      return;
    }
    const essay: AdminChemistryEssay = {
      ...parsed.data,
      id,
      subject: essaySubject,
      lesson: parsed.data.lesson as LessonId,
      createdAt: now,
      updatedAt: now,
    };
    const saved = await store.upsertAdminEssay(essay);
    res.status(201).json({ essay: saved });
  });

  router.put('/essays/:id', async (req, res) => {
    const existing = await store.getAdminEssayById(req.params.id);
    if (!existing) {
      res.status(404).json({ error: 'Không tìm thấy bài tự luận cần cập nhật.' });
      return;
    }
    const parsed = essayPayloadSchema.safeParse({
      ...req.body,
      id: req.params.id,
      subject: existing.subject,
    });
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu cập nhật bài tự luận không hợp lệ.',
        issues: parsed.error.issues,
      });
      return;
    }
    if (!isValidLessonForSubject(existing.subject, parsed.data.lesson)) {
      res.status(400).json({ error: `Bài học không khớp môn ${existing.subject}.` });
      return;
    }
    const updated: AdminChemistryEssay = {
      ...parsed.data,
      id: req.params.id,
      subject: existing.subject,
      lesson: parsed.data.lesson as LessonId,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    };
    const saved = await store.upsertAdminEssay(updated);
    res.json({ essay: saved });
  });

  router.delete('/essays/:id', async (req, res) => {
    const deleted = await store.deleteAdminEssay(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Không tìm thấy bài tự luận cần xóa.' });
      return;
    }
    res.json({ ok: true });
  });

  // ==================== ADMIN HISTORY 12 ESSAYS (Q2, Q3 & Q4) + RECALL ====================
  router.get('/history-recall', async (_req, res) => {
    const essays = await store.listAdminHistoryEssays();
    const published = essays.filter((e) => e.status === 'published').length;
    const recallActive = essays.filter((e) => e.status === 'published' && e.recallEnabled).length;
    const recallConfigured = essays.filter((e) => e.recallEnabled).length;
    res.json({
      essays,
      stats: {
        total: essays.length,
        published,
        draft: essays.length - published,
        recallActive,
        recallConfigured,
      },
    });
  });

  router.put('/history-recall/:id', async (req, res) => {
    const existing = await store.getAdminHistoryEssay(req.params.id);
    if (!existing) {
      res.status(404).json({
        error: 'Không tìm thấy nội dung tự luận Lịch sử 12 (hỗ trợ Câu 2, Câu 3 và Câu 4).',
      });
      return;
    }
    const parsed = adminHistoryEssayUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu tự luận Lịch sử 12 không hợp lệ.',
        issues: parsed.error.issues,
      });
      return;
    }
    const now = new Date().toISOString();
    const updated = await store.upsertAdminHistoryEssay({
      ...existing,
      title: parsed.data.title,
      detailedMd: parsed.data.detailedMd,
      conciseMd: parsed.data.conciseMd,
      comparisonRows: parsed.data.comparisonRows,
      recallGroups: parsed.data.recallGroups,
      recallEnabled: parsed.data.recallEnabled,
      status: parsed.data.status,
      reviewedAt:
        parsed.data.status === 'published' ? (existing.reviewedAt ?? now) : existing.reviewedAt,
      updatedAt: now,
    });
    res.json({ essay: updated });
  });

  router.patch('/history-recall/:id/toggle', async (req, res) => {
    const existing = await store.getAdminHistoryEssay(req.params.id);
    if (!existing) {
      res.status(404).json({ error: 'Không tìm thấy nội dung tự luận Lịch sử 12.' });
      return;
    }
    const parsed = adminHistoryEssayToggleSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Dữ liệu chuyển trạng thái không hợp lệ.' });
      return;
    }
    const now = new Date().toISOString();
    const nextStatus = parsed.data.status ?? existing.status;
    const nextRecall = parsed.data.recallEnabled ?? existing.recallEnabled;
    const updated = await store.upsertAdminHistoryEssay({
      ...existing,
      status: nextStatus,
      recallEnabled: nextRecall,
      reviewedAt: nextStatus === 'published' ? (existing.reviewedAt ?? now) : existing.reviewedAt,
      updatedAt: now,
    });
    res.json({ essay: updated });
  });

  router.get('/settings', async (_req, res) => {
    const [scoringConfig, stats, usage] = await Promise.all([
      store.getScoringConfig(),
      store.getBankStats(),
      store.getTotalPlayersAndAttempts(),
    ]);
    res.json({ scoringConfig, stats, usage });
  });

  router.put('/settings', async (req, res) => {
    const parsed = adminSettingsUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Cấu hình không hợp lệ.' });
      return;
    }
    const { scoringConfig, newAccessCode, currentAdminPassword, newAdminPassword } = parsed.data;

    if (newAdminPassword) {
      const currentHash = await store.getAdminPasswordHash();
      if (!currentAdminPassword || !verifySecret(currentAdminPassword, currentHash)) {
        res.status(400).json({ error: 'Mật khẩu quản trị hiện tại không đúng.' });
        return;
      }
      await store.setAdminPassword(newAdminPassword);
    }

    if (newAccessCode) {
      await store.setAccessCode(newAccessCode);
    }

    if (scoringConfig) {
      await store.setScoringConfig(scoringConfig);
    }

    res.json({
      ok: true,
      scoringConfig: await store.getScoringConfig(),
      accessCodeUpdated: Boolean(newAccessCode),
      adminPasswordUpdated: Boolean(newAdminPassword),
    });
  });

  return router;
}
