import { Router, type Request } from 'express';
import { readPlayerIdFromRequest } from '../auth.js';
import { type LessonId, type PlayerSession } from '../../shared/types.js';
import type { QuizStoreLike } from '../storeInterface.js';
import { essayCheckStepBodySchema, isValidLessonForSubject } from '../validation.js';

export function createEssaysRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();

  async function getAuthenticatedPlayer(req: Request): Promise<PlayerSession | null> {
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    if (!playerId) return null;
    return store.getPlayer(playerId);
  }

  router.get('/', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Vui lòng nhập mã truy cập và tên hiển thị để ôn tập tự luận.' });
      return;
    }
    const rawSubject = String(req.query.subject ?? 'hoa-hoc-12');
    const subject = rawSubject === 'sinh-hoc-12' ? ('sinh-hoc-12' as const) : ('hoa-hoc-12' as const);
    const rawLesson = String(req.query.lesson ?? 'all');
    const lesson: LessonId | 'all' =
      rawLesson !== 'all' && isValidLessonForSubject(subject, rawLesson) ? rawLesson : 'all';

    try {
      await store.recordPlayerSubjectActivity(player.playerId, subject);
    } catch {
      // Non-critical activity recording
    }

    const essays = await store.listStudentEssays(player.playerId, { subject, lesson });
    const completedCount = essays.filter((e) => e.isCompleted).length;
    res.json({
      subject,
      essays,
      stats: {
        totalEssays: essays.length,
        completedEssays: completedCount,
      },
    });
  });

  router.get('/:essayId', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Vui lòng nhập mã truy cập và tên hiển thị để làm bài tự luận.' });
      return;
    }
    const essay = await store.getStudentEssayDetail(req.params.essayId, player.playerId);
    if (!essay) {
      res.status(404).json({ error: 'Không tìm thấy bài tự luận hoặc bài chưa được công khai.' });
      return;
    }
    try {
      await store.recordPlayerSubjectActivity(player.playerId, essay.subject);
    } catch {
      // Non-critical activity recording
    }
    res.json({ essay });
  });

  router.post('/:essayId/check-step', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    const parsed = essayCheckStepBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Dữ liệu bước làm không hợp lệ.' });
      return;
    }
    const outcome = await store.checkEssayStep(
      req.params.essayId,
      player.playerId,
      parsed.data.stepId,
      parsed.data.answer,
    );
    if (outcome.status !== 'ok') {
      if (outcome.status === 'not_found') {
        res.status(404).json({ error: 'Không tìm thấy bài tự luận.' });
        return;
      }
      if (outcome.status === 'step_not_found') {
        res.status(404).json({ error: 'Không tìm thấy bước này trong bài tự luận.' });
        return;
      }
      res.status(400).json({ error: 'Vui lòng nhập hoặc chọn đáp án hợp lệ trước khi kiểm tra.' });
      return;
    }
    res.json({
      result: outcome.result,
      completedSteps: outcome.completedSteps,
      totalSteps: outcome.totalSteps,
      isCompleted: outcome.isCompleted,
    });
  });

  router.post('/:essayId/reveal-solution', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    const revealed = await store.revealEssaySolution(req.params.essayId, player.playerId);
    if (!revealed) {
      res.status(404).json({ error: 'Không tìm thấy bài tự luận.' });
      return;
    }
    res.json(revealed);
  });

  router.post('/:essayId/reset', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    await store.resetEssayProgress(req.params.essayId, player.playerId);
    res.json({ ok: true });
  });

  return router;
}
