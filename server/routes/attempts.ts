import { Router, type Request } from 'express';
import { readPlayerIdFromRequest } from '../auth.js';
import {
  SUBJECTS,
  type LessonId,
  type LessonQuestionCounts,
  type PlayerSession,
  type SubjectId,
} from '../../shared/types.js';
import type { QuizStoreLike } from '../storeInterface.js';
import { answersBodySchema, createAttemptSchema, singleAnswerBodySchema } from '../validation.js';

export function createAttemptsRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();

  async function getAuthenticatedPlayer(req: Request): Promise<PlayerSession | null> {
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    if (!playerId) return null;
    return store.getPlayer(playerId);
  }

  router.get('/me', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Vui lòng nhập mã truy cập và tên hiển thị.' });
      return;
    }
    const [activeAttempt, recentAttempts, subjectCounts, scoringConfig, ...lessonCountMaps] =
      await Promise.all([
        store.getActiveAttemptForPlayer(player.playerId),
        store.getRecentSubmittedAttempts(player.playerId, 30),
        store.getSubjectCounts(),
        store.getScoringConfig(),
        ...SUBJECTS.map((s) => store.getLessonQuestionCounts(s.id)),
      ]);
    const subjectTypeCounts = {} as Record<SubjectId, LessonQuestionCounts>;
    const subjectLessonCounts = {} as Record<SubjectId, Record<string, LessonQuestionCounts>>;
    SUBJECTS.forEach((s, idx) => {
      const map = lessonCountMaps[idx] ?? {};
      subjectLessonCounts[s.id] = map;
      const agg: LessonQuestionCounts = { total: 0, mcq: 0, trueFalse: 0, shortAnswer: 0 };
      for (const c of Object.values(map)) {
        agg.total += c.total;
        agg.mcq += c.mcq;
        agg.trueFalse += c.trueFalse;
        agg.shortAnswer += c.shortAnswer;
      }
      subjectTypeCounts[s.id] = agg;
    });
    res.json({
      activeAttempt,
      recentAttempts,
      approvedQuestionCount: subjectCounts['lich-su-12'],
      subjectCounts,
      subjectTypeCounts,
      subjectLessonCounts,
      scoringConfig,
    });
  });

  router.post('/', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Vui lòng nhập mã truy cập trước khi bắt đầu ôn tập.' });
      return;
    }
    const parsed = createAttemptSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Thông tin môn học hoặc số lượng câu hỏi không hợp lệ.' });
      return;
    }
    try {
      const attempt = await store.createAttempt(
        player,
        parsed.data.subject,
        parsed.data.questionCount,
        {
          lesson: (parsed.data.lesson as LessonId | null) ?? null,
          questionType: parsed.data.questionType,
          knowledgeLessonId: parsed.data.knowledgeLessonId ?? null,
        },
      );
      try {
        await store.recordPlayerSubjectActivity(player.playerId, parsed.data.subject);
      } catch {
        // Non-critical subject activity recording
      }
      res.status(201).json(attempt);
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Không thể tạo lượt làm bài mới.',
      });
    }
  });

  router.get('/:attemptId', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Vui lòng đăng nhập lại bằng mã truy cập.' });
      return;
    }
    const result = await store.getAttemptForOwner(req.params.attemptId, player.playerId);
    if (result.kind === 'not_found') {
      res.status(404).json({ error: 'Không tìm thấy lượt làm bài này.' });
      return;
    }
    if (result.kind === 'forbidden') {
      res.status(403).json({ error: 'Bạn không có quyền truy cập lượt làm bài của người chơi khác.' });
      return;
    }
    if (result.kind === 'abandoned') {
      res.status(410).json({ error: 'Lượt làm bài này đã bị hủy.' });
      return;
    }
    res.json(result.data);
  });

  router.patch('/:attemptId/progress', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    const parsed = answersBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Định dạng câu trả lời không hợp lệ.' });
      return;
    }
    const outcome = await store.saveAttemptProgress(
      req.params.attemptId,
      player.playerId,
      parsed.data.answers,
    );
    if (outcome.status === 'not_found') {
      res.status(404).json({ error: 'Không tìm thấy lượt làm bài.' });
      return;
    }
    if (outcome.status === 'forbidden') {
      res.status(403).json({ error: 'Bạn không có quyền cập nhật lượt làm bài này.' });
      return;
    }
    if (outcome.status === 'closed') {
      res.status(409).json({ error: 'Lượt làm bài đã kết thúc.' });
      return;
    }
    res.json(outcome);
  });

  router.post('/:attemptId/abandon', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    const ok = await store.abandonAttempt(req.params.attemptId, player.playerId);
    if (!ok) {
      res.status(404).json({ error: 'Không tìm thấy lượt làm bài dang dở để hủy.' });
      return;
    }
    res.json({ ok: true });
  });

  router.post('/:attemptId/answer', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    const parsed = singleAnswerBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res
        .status(400)
        .json({ error: parsed.error.issues[0]?.message ?? 'Dữ liệu câu trả lời không hợp lệ.' });
      return;
    }
    const outcome = await store.answerQuestion(
      req.params.attemptId,
      player.playerId,
      parsed.data.questionId,
      parsed.data.answer,
    );
    if (outcome.status === 'ok') {
      res.json(outcome.data);
      return;
    }
    if (outcome.status === 'not_found') {
      res.status(404).json({ error: 'Không tìm thấy phiên luyện tập.' });
      return;
    }
    if (outcome.status === 'forbidden') {
      res.status(403).json({ error: 'Bạn không có quyền trả lời phiên của người chơi khác.' });
      return;
    }
    if (outcome.status === 'closed') {
      res.status(409).json({ error: 'Phiên luyện tập này đã kết thúc.' });
      return;
    }
    if (outcome.status === 'question_not_found') {
      res.status(404).json({ error: 'Câu hỏi không nằm trong phiên luyện tập này.' });
      return;
    }
    if (outcome.status === 'already_answered') {
      res.status(409).json({ error: 'Câu hỏi này đã được trả lời và khóa đáp án.' });
      return;
    }
    res.status(400).json({ error: 'Vui lòng chọn đầy đủ đáp án hợp lệ cho câu hỏi này.' });
  });

  router.post('/:attemptId/submit', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    const outcome = await store.submitAttempt(req.params.attemptId, player.playerId);
    if (outcome.status === 'ok') {
      res.json(outcome.data);
      return;
    }
    if (outcome.status === 'not_found') {
      res.status(404).json({ error: 'Không tìm thấy phiên luyện tập.' });
      return;
    }
    if (outcome.status === 'forbidden') {
      res.status(403).json({ error: 'Bạn không có quyền kết thúc phiên luyện tập này.' });
      return;
    }
    if (outcome.status === 'already_submitted') {
      res.status(409).json({ error: 'Phiên luyện tập này đã được kết thúc và lưu trước đó.' });
      return;
    }
    if (outcome.status === 'no_answers') {
      res.status(400).json({
        error:
          'Bạn chưa trả lời câu hỏi nào. Hãy trả lời ít nhất 1 câu để lưu kết quả hoặc chọn Hủy phiên.',
      });
      return;
    }
    res.status(410).json({ error: 'Phiên luyện tập này đã bị hủy.' });
  });

  return router;
}
