import { Router } from 'express';
import { readPlayerIdFromRequest } from '../auth.js';
import { createRateLimiter } from '../rateLimit.js';
import type { QuizStoreLike } from '../storeInterface.js';
import type { FeedbackSubmitResponse } from '../../shared/types.js';
import { createFeedbackSchema } from '../validation.js';

const PLAYER_WINDOW_SHORT_MS = 10 * 60 * 1000;
const PLAYER_WINDOW_SHORT_MAX = 3;
const PLAYER_WINDOW_DAY_MS = 24 * 60 * 60 * 1000;
const PLAYER_WINDOW_DAY_MAX = 10;

export function createFeedbackRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();

  const feedbackIpLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 30,
    message: 'Bạn đã gửi đóng góp quá nhiều lần trong thời gian ngắn. Vui lòng thử lại sau ít phút.',
  });

  // Students can ONLY submit feedback; reading/listing/updating/deleting is strictly Admin-only.
  router.post('/', feedbackIpLimiter, async (req, res) => {
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    if (!playerId) {
      res.status(401).json({ error: 'Vui lòng nhập mã truy cập và tên hiển thị trước khi gửi đóng góp.' });
      return;
    }

    const player = await store.getPlayer(playerId);
    if (!player) {
      res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.' });
      return;
    }

    const parsed = createFeedbackSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Nội dung đóng góp không hợp lệ.',
      });
      return;
    }

    // DB-backed per-player anti-spam limits (persists across server restarts)
    if (process.env.DISABLE_RATE_LIMIT !== 'true') {
      const nowMs = Date.now();
      const shortSince = new Date(nowMs - PLAYER_WINDOW_SHORT_MS).toISOString();
      const daySince = new Date(nowMs - PLAYER_WINDOW_DAY_MS).toISOString();
      const [recentShort, recentDay] = await Promise.all([
        store.countRecentFeedbackByPlayer(player.playerId, shortSince),
        store.countRecentFeedbackByPlayer(player.playerId, daySince),
      ]);

      if (recentShort >= PLAYER_WINDOW_SHORT_MAX) {
        res.status(429).json({
          error: `Bạn đã gửi ${PLAYER_WINDOW_SHORT_MAX} đóng góp trong 10 phút qua. Vui lòng chờ vài phút rồi gửi tiếp.`,
        });
        return;
      }
      if (recentDay >= PLAYER_WINDOW_DAY_MAX) {
        res.status(429).json({
          error: `Bạn đã đạt giới hạn ${PLAYER_WINDOW_DAY_MAX} đóng góp trong 24 giờ qua. Cảm ơn bạn đã góp ý!`,
        });
        return;
      }
    }

    // Always derive sender identity from authenticated PlayerSession (never from client payload)
    const created = await store.createFeedback({
      playerId: player.playerId,
      senderName: player.displayName,
      category: parsed.data.category,
      subject: parsed.data.subject,
      title: parsed.data.title,
      content: parsed.data.content,
      driveUrl: parsed.data.driveUrl,
    });

    const receipt: FeedbackSubmitResponse = {
      id: created.id,
      senderName: created.senderName,
      category: created.category,
      subject: created.subject,
      title: created.title,
      driveUrl: created.driveUrl,
      status: created.status,
      createdAt: created.createdAt,
    };

    res.status(201).json(receipt);
  });

  return router;
}
