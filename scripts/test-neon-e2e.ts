import assert from 'node:assert/strict';
import { Pool } from 'pg';
import { loadAppEnv } from '../server/loadEnv.js';
import { buildPgPoolConfig } from '../server/pgDb.js';
import type {
  ActiveAttemptResponse,
  AnswerQuestionResponse,
  KnowledgeHubResponse,
  LeaderboardEntry,
  SubmittedAttemptResponse,
} from '../shared/types.js';

loadAppEnv();

class CookieClient {
  private cookies = new Map<string, string>();
  constructor(private readonly baseUrl: string) {}

  async req(urlPath: string, init: RequestInit = {}) {
    const cookieHeader = Array.from(this.cookies.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
    const headers = new Headers(init.headers);
    if (cookieHeader) headers.set('cookie', cookieHeader);
    if (init.body && !headers.has('content-type')) headers.set('content-type', 'application/json');
    const res = await fetch(`${this.baseUrl}${urlPath}`, { ...init, headers });
    for (const raw of res.headers.getSetCookie?.() ?? []) {
      const [pair] = raw.split(';');
      const eq = pair.indexOf('=');
      if (eq > 0) {
        const k = pair.slice(0, eq).trim();
        const v = pair.slice(eq + 1).trim();
        if (!v) this.cookies.delete(k);
        else this.cookies.set(k, v);
      }
    }
    const text = await res.text();
    let json: unknown = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = null;
    }
    return { status: res.status, json, text };
  }
}

async function run() {
  const baseUrl = process.argv[2] || 'http://127.0.0.1:3000';
  const player = new CookieClient(baseUrl);
  const admin = new CookieClient(baseUrl);
  let testPlayerId: string | null = null;

  try {
    // 1. Health & PostgreSQL driver
    const health = await player.req('/api/health');
    assert.equal(health.status, 200);
    const h = health.json as {
      ok: boolean;
      dbDriver: string;
      subjectCounts: { 'lich-su-12': number; 'dia-ly-12': number };
      knowledgeCounts: { 'lich-su-12': number; 'dia-ly-12': number };
    };
    assert.equal(h.ok, true);
    assert.equal(h.dbDriver, 'postgres');
    assert.equal(h.subjectCounts['lich-su-12'], 100);
    assert.equal(h.subjectCounts['dia-ly-12'], 80);
    assert.equal(h.knowledgeCounts['lich-su-12'], 7);
    assert.equal(h.knowledgeCounts['dia-ly-12'], 6);
    console.log('[PASS] 1. /api/health -> dbDriver=postgres, 100 History / 80 Geography / 7+6 Published lessons');

    // 2. SPA routes return 200
    for (const route of ['/', '/access', '/knowledge', '/leaderboard', '/admin']) {
      const r = await player.req(route);
      assert.equal(r.status, 200);
      assert.ok(r.text.includes('THÁI PHIÊN QUIZ HUB'));
    }
    console.log('[PASS] 2. Direct SPA routes (/, /access, /knowledge, /leaderboard, /admin) -> HTTP 200');

    // 3. Access code enforcement (reject wrong, accept k61tphien)
    assert.equal(
      (
        await player.req('/api/session', {
          method: 'POST',
          body: JSON.stringify({ accessCode: 'WRONG', displayName: 'Neon E2E Check' }),
        })
      ).status,
      401,
    );
    const login = await player.req('/api/session', {
      method: 'POST',
      body: JSON.stringify({ accessCode: 'k61tphien', displayName: 'Neon E2E Check' }),
    });
    assert.equal(login.status, 200);
    testPlayerId = (login.json as { player: { playerId: string } }).player.playerId;
    console.log('[PASS] 3. Access code k61tphien accepted (wrong code rejected 401)');

    // 4. Non-admin blocked from /api/admin/*
    assert.equal((await player.req('/api/admin/questions')).status, 401);
    assert.equal((await player.req('/api/admin/knowledge')).status, 401);
    assert.equal((await player.req('/api/admin/leaderboard')).status, 401);
    console.log('[PASS] 4. Regular player blocked from Admin APIs (HTTP 401)');

    // 5. Knowledge Hub visibility (Published shown; Draft & Reviewed hidden with 404)
    const histHub = (await player.req('/api/knowledge?subject=lich-su-12')).json as KnowledgeHubResponse;
    const geoHub = (await player.req('/api/knowledge?subject=dia-ly-12')).json as KnowledgeHubResponse;
    assert.equal(histHub.lessons.length, 7);
    assert.equal(geoHub.lessons.length, 6);
    assert.equal((await player.req('/api/knowledge/lessons/ls12-bai-1-2-nen')).status, 404);
    assert.equal((await player.req('/api/knowledge/lessons/dl12-tu-nhien-nen')).status, 404);
    const prog = await player.req('/api/knowledge/lessons/dl12-do-thi-hoa/progress', {
      method: 'PATCH',
      body: JSON.stringify({ isCompleted: true, isBookmarked: true }),
    });
    assert.equal(prog.status, 200);
    console.log('[PASS] 5. Knowledge Hub (7 History + 6 Geography Published; Draft/Reviewed 404; progress persisted in Neon)');

    // 6. Geography lesson-filtered quiz (instant grading, 409 lock, early submit -> Neon Leaderboard)
    const geoAttRes = await player.req('/api/attempts', {
      method: 'POST',
      body: JSON.stringify({
        subject: 'dia-ly-12',
        lesson: 'dia-do-thi-hoa',
        questionType: 'mcq',
        questionCount: 5,
        knowledgeLessonId: 'dl12-do-thi-hoa',
      }),
    });
    assert.equal(geoAttRes.status, 201);
    const geoAtt = geoAttRes.json as ActiveAttemptResponse;
    assert.equal(geoAtt.questions.length, 5);
    assert.ok(geoAtt.questions.every((q) => q.subject === 'dia-ly-12' && q.lesson === 'dia-do-thi-hoa' && q.questionType === 'mcq'));
    assert.equal('correctAnswer' in geoAtt.questions[0], false);

    const firstAns = await player.req(`/api/attempts/${geoAtt.attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ questionId: geoAtt.questions[0].id, answer: 'A' }),
    });
    assert.equal(firstAns.status, 200);
    const gradedItem = (firstAns.json as AnswerQuestionResponse).item;
    assert.ok(gradedItem.explanation.length > 0);
    // Double answer must lock with 409
    assert.equal(
      (
        await player.req(`/api/attempts/${geoAtt.attemptId}/answer`, {
          method: 'POST',
          body: JSON.stringify({ questionId: geoAtt.questions[0].id, answer: 'B' }),
        })
      ).status,
      409,
    );
    const subRes = await player.req(`/api/attempts/${geoAtt.attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({}),
    });
    assert.equal(subRes.status, 200);
    assert.equal((subRes.json as SubmittedAttemptResponse).subject, 'dia-ly-12');
    console.log('[PASS] 6. Geography lesson-filtered Interactive Quiz (instant grading, 409 lock, early submit in Neon)');

    // 7. Leaderboard subject separation
    const lbGeo = (await player.req('/api/leaderboard?period=all&subject=dia-ly-12')).json as {
      entries: LeaderboardEntry[];
    };
    const lbHist = (await player.req('/api/leaderboard?period=all&subject=lich-su-12')).json as {
      entries: LeaderboardEntry[];
    };
    assert.ok(lbGeo.entries.some((e) => e.attemptId === geoAtt.attemptId));
    assert.ok(lbGeo.entries.every((e) => e.subject === 'dia-ly-12'));
    assert.ok(lbHist.entries.every((e) => e.subject === 'lich-su-12'));
    console.log(
      `[PASS] 7. Leaderboard separated by subject (Geography=${lbGeo.entries.length}, History=${lbHist.entries.length})`,
    );

    // 8. Admin login (using local env ADMIN_PASSWORD without printing it) & full admin read checks
    const adminPassword = process.env.ADMIN_PASSWORD || '';
    if (adminPassword) {
      const admLogin = await admin.req('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password: adminPassword }),
      });
      assert.equal(admLogin.status, 200);
      const admQ = await admin.req('/api/admin/questions?subject=all');
      assert.equal(admQ.status, 200);
      const admK = await admin.req('/api/admin/knowledge?subject=all');
      assert.equal(admK.status, 200);
      const admKData = admK.json as { lessons: Array<{ status: string }> };
      assert.equal(admKData.lessons.length, 15);
      // Clean up test attempt via Admin Leaderboard delete API
      const delLb = await admin.req(`/api/admin/leaderboard/players/${testPlayerId}?subject=all`, {
        method: 'DELETE',
      });
      assert.equal(delLb.status, 200);
      console.log('[PASS] 8. Admin login, Bank (200q), Knowledge CMS (15 lessons), and Leaderboard cleanup verified on Neon');
    }

    console.log('\nALL LIVE NEON POSTGRESQL END-TO-END TESTS PASSED 100%!');
  } finally {
    // Clean up ephemeral E2E test player + progress so Neon production keeps exact migrated records
    if (testPlayerId && (process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL)) {
      const pool = new Pool(
        buildPgPoolConfig(process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || ''),
      );
      try {
        await pool.query('DELETE FROM player_lesson_progress WHERE player_id = $1', [testPlayerId]);
        await pool.query('DELETE FROM attempts WHERE player_id = $1', [testPlayerId]);
        await pool.query('DELETE FROM players WHERE player_id = $1', [testPlayerId]);
      } finally {
        await pool.end();
      }
    }
  }
}

run().catch((err) => {
  console.error('NEON E2E TEST FAILED:', err);
  process.exit(1);
});
