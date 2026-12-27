import cookieParser from 'cookie-parser';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { loadOrCreateSessionSecret } from './auth.js';
import { QuizStore } from './db.js';
import { PgQuizStore } from './pgDb.js';
import { createAdminRouter } from './routes/admin.js';
import { createAttemptsRouter } from './routes/attempts.js';
import { createEssaysRouter } from './routes/essays.js';
import { createFeedbackRouter } from './routes/feedback.js';
import { createHistoryRecallRouter } from './routes/historyRecall.js';
import { createKnowledgeRouter } from './routes/knowledge.js';
import { createLeaderboardRouter } from './routes/leaderboard.js';
import { createNotificationsRouter } from './routes/notifications.js';
import { createSessionRouter } from './routes/session.js';
import type { QuizStoreLike } from './storeInterface.js';

export interface AppConfig {
  rootDir?: string;
  databaseUrl?: string;
  dbPath?: string;
  seedPath?: string;
  geoSeedPath?: string;
  chemSeedPath?: string;
  bioSeedPath?: string;
  knowledgeSeedPath?: string;
  chemKnowledgeSeedPath?: string;
  bioKnowledgeSeedPath?: string;
  chemEssaysSeedPath?: string;
  bioEssaysSeedPath?: string;
  historyRecallSeedPath?: string;
  clientDistDir?: string;
  sessionSecret?: string;
  defaultAccessCode?: string;
  defaultAdminPassword?: string;
}

export function createApp(config: AppConfig = {}): {
  app: Express;
  store: QuizStoreLike;
  ready: Promise<void>;
} {
  const rootDir = config.rootDir ?? process.cwd();
  const dataDir = path.resolve(rootDir, 'data');
  const seedPath = path.resolve(rootDir, config.seedPath ?? 'data/seed-questions.json');
  const geoSeedPath = path.resolve(
    rootDir,
    config.geoSeedPath ?? 'data/seed-geography-questions.json',
  );
  const chemSeedPath = path.resolve(
    rootDir,
    config.chemSeedPath ?? 'data/seed-chemistry-questions.json',
  );
  const bioSeedPath = path.resolve(
    rootDir,
    config.bioSeedPath ?? 'data/seed-biology-questions.json',
  );
  const knowledgeSeedPath = path.resolve(
    rootDir,
    config.knowledgeSeedPath ?? 'data/seed-knowledge.json',
  );
  const chemKnowledgeSeedPath = path.resolve(
    rootDir,
    config.chemKnowledgeSeedPath ?? 'data/seed-chemistry-knowledge.json',
  );
  const bioKnowledgeSeedPath = path.resolve(
    rootDir,
    config.bioKnowledgeSeedPath ?? 'data/seed-biology-knowledge.json',
  );
  const chemEssaysSeedPath = path.resolve(
    rootDir,
    config.chemEssaysSeedPath ?? 'data/seed-chemistry-essays.json',
  );
  const bioEssaysSeedPath = path.resolve(
    rootDir,
    config.bioEssaysSeedPath ?? 'data/seed-biology-essays.json',
  );
  const historyRecallSeedPath = path.resolve(
    rootDir,
    config.historyRecallSeedPath ?? 'data/seed-history-recall.json',
  );
  const clientDistDir = path.resolve(rootDir, config.clientDistDir ?? 'dist/client');

  const defaultAccessCode = config.defaultAccessCode ?? process.env.ACCESS_CODE ?? 'k61tphien';
  const defaultAdminPassword =
    config.defaultAdminPassword ??
    process.env.ADMIN_PASSWORD ??
    crypto.randomBytes(24).toString('hex');
  const databaseUrl = (config.databaseUrl ?? process.env.DATABASE_URL ?? '').trim();
  const directDatabaseUrl = (process.env.DATABASE_URL_UNPOOLED ?? '').trim() || undefined;

  const sessionSecret = config.sessionSecret ?? loadOrCreateSessionSecret(dataDir);

  let store: QuizStoreLike;
  if (databaseUrl) {
    store = new PgQuizStore({
      databaseUrl,
      directDatabaseUrl,
      seedPath,
      geoSeedPath,
      chemSeedPath,
      bioSeedPath,
      knowledgeSeedPath,
      chemKnowledgeSeedPath,
      bioKnowledgeSeedPath,
      chemEssaysSeedPath,
      bioEssaysSeedPath,
      historyRecallSeedPath,
      defaultAccessCode,
      defaultAdminPassword,
    });
  } else {
    const dbPath = path.resolve(rootDir, config.dbPath ?? process.env.DB_PATH ?? 'data/quiz.sqlite');
    store = new QuizStore({
      dbPath,
      seedPath,
      geoSeedPath,
      chemSeedPath,
      bioSeedPath,
      knowledgeSeedPath,
      chemKnowledgeSeedPath,
      bioKnowledgeSeedPath,
      chemEssaysSeedPath,
      bioEssaysSeedPath,
      historyRecallSeedPath,
      defaultAccessCode,
      defaultAdminPassword,
    });
  }

  let initState: 'initializing' | 'ready' | 'failed' = 'initializing';
  const ready = store.init().then(
    () => {
      initState = 'ready';
    },
    (err) => {
      initState = 'failed';
      throw err;
    },
  );
  // Prevent Node unhandledRejection before callers await `ready`;
  // `ready` itself stays rejected for startup handling and `/api` middleware.
  ready.catch(() => {});

  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });
  app.use(express.json({ limit: '2mb' }));
  app.use(cookieParser());

  // Lightweight liveness endpoint (no DB queries, independent of `ready` state).
  app.get('/api/healthz', (_req, res) => {
    res.status(200).json({
      ok: true,
      status: initState,
      ready: initState === 'ready',
      dbDriver: store.driver,
      uptimeSec: Math.floor(process.uptime()),
    });
  });

  // Lightweight readiness endpoint for Render `healthCheckPath` (no DB queries; reflects `initState` only).
  app.get('/api/readyz', (_req, res) => {
    const isReady = initState === 'ready';
    res.status(isReady ? 200 : 503).json({
      ok: isReady,
      status: initState,
      ready: isReady,
      dbDriver: store.driver,
      uptimeSec: Math.floor(process.uptime()),
    });
  });

  // Ensure async DB initialization has completed before serving any API requests.
  app.use('/api', async (_req, _res, next) => {
    try {
      await ready;
      next();
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/health', async (_req, res) => {
    const [approvedQuestions, subjectCounts, knowledgeCounts, essayCounts] = await Promise.all([
      store.getApprovedCount(),
      store.getSubjectCounts(),
      store.getPublishedKnowledgeCounts(),
      store.getEssayCounts(),
    ]);
    res.json({
      ok: true,
      dbDriver: store.driver,
      approvedQuestions,
      subjectCounts,
      knowledgeCounts,
      essayCounts,
    });
  });

  app.use('/api/session', createSessionRouter(store, sessionSecret));
  app.use('/api/attempts', createAttemptsRouter(store, sessionSecret));
  app.use('/api/essays', createEssaysRouter(store, sessionSecret));
  app.use('/api/history-recall', createHistoryRecallRouter(store, sessionSecret));
  app.use('/api/knowledge', createKnowledgeRouter(store, sessionSecret));
  app.use('/api/leaderboard', createLeaderboardRouter(store, sessionSecret));
  app.use('/api/feedback', createFeedbackRouter(store, sessionSecret));
  app.use('/api/notifications', createNotificationsRouter(store, sessionSecret));
  app.use('/api/admin', createAdminRouter(store, sessionSecret));

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Không tìm thấy API yêu cầu.' });
  });

  if (fs.existsSync(clientDistDir)) {
    app.use(express.static(clientDistDir));
    app.get(/^\/(?!api\/).*/, (_req, res) => {
      res.sendFile('index.html', { root: clientDistDir });
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled server error:', err);
    res.status(500).json({ error: 'Đã xảy ra lỗi hệ thống. Vui lòng thử lại.' });
  });

  return { app, store, ready };
}
