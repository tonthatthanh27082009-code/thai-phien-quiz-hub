import { Router, type Request } from 'express';
import type { HistoryQuestionNumber, HistoryRecallMode, PlayerSession } from '../../shared/types.js';
import { readPlayerIdFromRequest } from '../auth.js';
import type { QuizStoreLike } from '../storeInterface.js';
import { historyRecallGradeBodySchema } from '../validation.js';

export function createHistoryRecallRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();

  async function getAuthenticatedPlayer(req: Request): Promise<PlayerSession | null> {
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    if (!playerId) return null;
    return store.getPlayer(playerId);
  }

  router.get('/study', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Vui lòng nhập mã truy cập và tên hiển thị để xem tự luận Lịch sử 12.' });
      return;
    }
    try {
      await store.recordPlayerSubjectActivity(player.playerId, 'lich-su-12');
    } catch {
      // Non-critical activity tracking
    }
    const data = await store.getStudentHistoryEssayStudy(player.playerId);
    res.json(data);
  });

  router.get('/practice', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Vui lòng đăng nhập để luyện nhớ tự luận Lịch sử 12.' });
      return;
    }
    const rawMode = String(req.query.mode ?? 'single_question');
    const mode: HistoryRecallMode =
      rawMode === 'mixed_exam' || rawMode === 'mistake_review' ? rawMode : 'single_question';

    const rawQ = String(req.query.questionNumber ?? '');
    const questionNumber: HistoryQuestionNumber | undefined =
      rawQ === '2' ? 2 : rawQ === '3' ? 3 : rawQ === '4' ? 4 : undefined;
    const rawRephrased = String(req.query.rephrased ?? '');
    const useRephrased = rawRephrased === '1' || rawRephrased === 'true';

    try {
      await store.recordPlayerSubjectActivity(player.playerId, 'lich-su-12');
    } catch {
      // Non-critical
    }

    const data = await store.getStudentHistoryRecallPractice(
      player.playerId,
      mode,
      questionNumber,
      useRephrased,
    );
    res.json(data);
  });

  router.post('/grade', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    const parsed = historyRecallGradeBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dữ liệu nộp bài luyện nhớ không hợp lệ.',
      });
      return;
    }

    const outcome = await store.gradeStudentHistoryRecall(
      player.playerId,
      parsed.data.mode,
      parsed.data.submissions,
      parsed.data.useRephrased,
    );
    if (outcome.status !== 'ok') {
      if (outcome.status === 'disabled') {
        res.status(403).json({ error: 'Chế độ luyện nhớ cho câu hỏi này hiện đang tạm tắt.' });
        return;
      }
      if (outcome.status === 'invalid_group') {
        res.status(400).json({ error: 'Nhóm ý nộp bài không khớp với nội dung tự luận.' });
        return;
      }
      if (outcome.status === 'invalid_option') {
        res.status(400).json({ error: 'Danh sách lựa chọn chứa mã phương án không hợp lệ.' });
        return;
      }
      res.status(404).json({ error: 'Nội dung tự luận Lịch sử 12 chưa được xuất bản.' });
      return;
    }

    try {
      await store.recordPlayerSubjectActivity(player.playerId, 'lich-su-12');
    } catch {
      // Non-critical
    }

    res.json(outcome.data);
  });

  router.post('/mistakes/reset', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    await store.resetStudentHistoryRecallProgress(player.playerId);
    const study = await store.getStudentHistoryEssayStudy(player.playerId);
    res.json({ ok: true, mistakeSummary: study.mistakeSummary });
  });

  return router;
}
