import { Router, type Request } from 'express';
import { readPlayerIdFromRequest } from '../auth.js';
import type { PlayerSession } from '../../shared/types.js';
import type { QuizStoreLike } from '../storeInterface.js';

export function createNotificationsRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();

  async function getAuthenticatedPlayer(req: Request): Promise<PlayerSession | null> {
    // Always derive student identity exclusively from the HttpOnly HMAC-signed cookie.
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    if (!playerId) return null;
    return store.getPlayer(playerId);
  }

  router.get('/', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Vui lòng nhập mã truy cập và tên hiển thị để xem thông báo.' });
      return;
    }
    const rawLimit = Number.parseInt(String(req.query.limit ?? '50'), 10);
    const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 100) : 50;
    const data = await store.listStudentNotifications(player.playerId, limit);
    res.json(data);
  });

  router.get('/unread-count', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
      return;
    }
    const unreadCount = await store.getStudentUnreadNotificationCount(player.playerId);
    res.json({ unreadCount });
  });

  router.post('/read-all', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
      return;
    }
    const result = await store.markAllNotificationsRead(player.playerId);
    res.json({ ok: true, ...result });
  });

  router.get('/:id', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
      return;
    }
    const notification = await store.getStudentNotificationDetail(player.playerId, req.params.id);
    if (!notification) {
      res.status(404).json({ error: 'Không tìm thấy thông báo phù hợp.' });
      return;
    }
    res.json({ notification });
  });

  router.post('/:id/read', async (req, res) => {
    const player = await getAuthenticatedPlayer(req);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
      return;
    }
    const outcome = await store.markNotificationRead(player.playerId, req.params.id);
    if (!outcome.ok) {
      res.status(404).json({ error: 'Không tìm thấy thông báo phù hợp để đánh dấu đã đọc.' });
      return;
    }
    res.json(outcome);
  });

  return router;
}
