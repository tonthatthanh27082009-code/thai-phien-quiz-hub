import { Router } from 'express';
import { readPlayerIdFromRequest } from '../auth.js';
import { parseSubjectFilter, type LeaderboardPeriod } from '../../shared/types.js';
import type { QuizStoreLike } from '../storeInterface.js';

export function createLeaderboardRouter(store: QuizStoreLike, sessionSecret: string): Router {
  const router = Router();

  router.get('/', async (req, res) => {
    const rawPeriod = String(req.query.period ?? 'all');
    const period: LeaderboardPeriod =
      rawPeriod === 'day' || rawPeriod === 'week' ? rawPeriod : 'all';
    const rawSubject = String(req.query.subject ?? 'all');
    const subject = parseSubjectFilter(rawSubject);

    const currentPlayerId = readPlayerIdFromRequest(req, sessionSecret);
    const [entries, scoringConfig] = await Promise.all([
      store.getLeaderboard(period, currentPlayerId, subject, 100),
      store.getScoringConfig(),
    ]);
    res.json({
      period,
      subject,
      entries,
      scoringConfig,
    });
  });

  return router;
}
