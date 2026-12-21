import { Router } from 'express';
import { readPlayerIdFromRequest } from '../auth.js';
import type { SubjectId } from '../../shared/types.js';
import type { QuizStoreLike } from '../storeInterface.js';
import { lessonProgressPatchSchema } from '../validation.js';

export function createKnowledgeRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();

  router.get('/', async (req, res) => {
    const rawSubject = String(req.query.subject ?? 'lich-su-12');
    const subject: SubjectId = rawSubject === 'dia-ly-12' ? 'dia-ly-12' : 'lich-su-12';
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    if (playerId && (await store.getPlayer(playerId))) {
      try {
        await store.recordPlayerSubjectActivity(playerId, subject);
      } catch {
        // Non-critical activity recording; never block student study flow
      }
    }
    const data = await store.getKnowledgeHub(subject, playerId);
    res.json(data);
  });

  router.get('/lessons/:lessonId', async (req, res) => {
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    const lesson = await store.getPublishedKnowledgeLesson(req.params.lessonId, playerId);
    if (!lesson) {
      res.status(404).json({ error: 'Không tìm thấy bài học hoặc bài học chưa được công khai.' });
      return;
    }
    if (playerId && (await store.getPlayer(playerId))) {
      try {
        await store.recordPlayerSubjectActivity(playerId, lesson.subject);
      } catch {
        // Non-critical activity recording
      }
    }
    res.json({ lesson });
  });

  router.patch('/lessons/:lessonId/progress', async (req, res) => {
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    if (!playerId || !(await store.getPlayer(playerId))) {
      res.status(401).json({ error: 'Vui lòng nhập mã truy cập và tên hiển thị để lưu tiến độ học.' });
      return;
    }
    const parsed = lessonProgressPatchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Dữ liệu tiến độ không hợp lệ.' });
      return;
    }
    const updated = await store.updatePlayerLessonProgress(
      playerId,
      req.params.lessonId,
      parsed.data,
    );
    if (!updated) {
      res.status(404).json({ error: 'Không tìm thấy bài học đã công khai.' });
      return;
    }
    res.json(updated);
  });

  return router;
}
