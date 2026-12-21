import { Router } from 'express';
import {
  buildCookieOptions,
  PLAYER_COOKIE_NAME,
  readPlayerIdFromRequest,
  signToken,
  verifySecret,
} from '../auth.js';
import { createRateLimiter } from '../rateLimit.js';
import type { QuizStoreLike } from '../storeInterface.js';
import { sessionLoginSchema, updateDisplayNameSchema } from '../validation.js';

const PLAYER_SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export function createSessionRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();
  const loginLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 40,
    message: 'Bạn đã thử nhập mã truy cập quá nhiều lần. Vui lòng thử lại sau ít phút.',
  });

  router.get('/', async (req, res) => {
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    const player = playerId ? await store.getPlayer(playerId) : null;
    if (player) {
      await store.touchPlayer(player.playerId);
    }
    const [subjectCounts, knowledgeCounts, essayCounts, scoringConfig] = await Promise.all([
      store.getSubjectCounts(),
      store.getPublishedKnowledgeCounts(),
      store.getEssayCounts(),
      store.getScoringConfig(),
    ]);
    res.json({
      authenticated: Boolean(player),
      player,
      approvedQuestionCount: subjectCounts['lich-su-12'],
      subjectCounts,
      knowledgeCounts,
      essayCounts,
      scoringConfig,
    });
  });

  router.post('/', loginLimiter, async (req, res) => {
    const parsed = sessionLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ.' });
      return;
    }

    const { accessCode, displayName, forceNewPlayer } = parsed.data;
    const storedHash = await store.getAccessCodeHash();
    if (!verifySecret(accessCode, storedHash)) {
      res.status(401).json({ error: 'Mã truy cập không chính xác. Vui lòng kiểm tra lại.' });
      return;
    }

    const existingId = forceNewPlayer ? null : readPlayerIdFromRequest(req, sessionSecret);
    const existingPlayer = existingId ? await store.getPlayer(existingId) : null;
    const player = existingPlayer
      ? (await store.updatePlayerName(existingPlayer.playerId, displayName)) ??
        (await store.createPlayer(displayName))
      : await store.createPlayer(displayName);

    const token = signToken(
      { role: 'player', playerId: player.playerId, iat: Date.now() },
      sessionSecret,
    );
    const [subjectCounts, knowledgeCounts, essayCounts, scoringConfig] = await Promise.all([
      store.getSubjectCounts(),
      store.getPublishedKnowledgeCounts(),
      store.getEssayCounts(),
      store.getScoringConfig(),
    ]);
    res.cookie(PLAYER_COOKIE_NAME, token, buildCookieOptions(PLAYER_SESSION_TTL_MS));
    res.status(200).json({
      authenticated: true,
      player,
      approvedQuestionCount: subjectCounts['lich-su-12'],
      subjectCounts,
      knowledgeCounts,
      essayCounts,
      scoringConfig,
    });
  });

  router.patch('/name', async (req, res) => {
    const playerId = readPlayerIdFromRequest(req, sessionSecret);
    if (!playerId) {
      res.status(401).json({ error: 'Phiên đăng nhập đã hết hạn.' });
      return;
    }
    const parsed = updateDisplayNameSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Tên không hợp lệ.' });
      return;
    }
    const updated = await store.updatePlayerName(playerId, parsed.data.displayName);
    if (!updated) {
      res.status(401).json({ error: 'Không tìm thấy hồ sơ người chơi.' });
      return;
    }
    res.json({ player: updated });
  });

  router.post('/logout', (_req, res) => {
    res.clearCookie(PLAYER_COOKIE_NAME, { path: '/' });
    res.json({ ok: true });
  });

  return router;
}
