import assert from 'node:assert/strict';
import fs from 'node:fs';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { createApp } from '../server/app.js';
import type {
  ActiveAttemptResponse,
  AdminKnowledgeLesson,
  AdminLeaderboardPlayerSummary,
  AnswerQuestionResponse,
  KnowledgeChapter,
  KnowledgeHubResponse,
  KnowledgeLessonDetail,
  KnowledgeLessonVersion,
  LeaderboardEntry,
  McqOptionKey,
  Question,
  SubjectCounts,
  SubmittedAttemptResponse,
  TfAnswer,
} from '../shared/types.js';

class CookieClient {
  private cookies = new Map<string, string>();
  constructor(private readonly baseUrl: string) {}

  async request(
    urlPath: string,
    init: RequestInit = {},
  ): Promise<{ status: number; json: unknown; text: string; headers: Headers }> {
    const cookieHeader = Array.from(this.cookies.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
    const headers = new Headers(init.headers);
    if (cookieHeader) headers.set('cookie', cookieHeader);
    if (init.body && !(init.body instanceof FormData) && !headers.has('content-type')) {
      headers.set('content-type', 'application/json');
    }
    const res = await fetch(`${this.baseUrl}${urlPath}`, { ...init, headers });
    const setCookies = res.headers.getSetCookie?.() ?? [];
    for (const raw of setCookies) {
      const [pair] = raw.split(';');
      const eq = pair.indexOf('=');
      if (eq > 0) {
        const name = pair.slice(0, eq).trim();
        const val = pair.slice(eq + 1).trim();
        if (!val) this.cookies.delete(name);
        else this.cookies.set(name, val);
      }
    }
    const text = await res.text();
    let json: unknown = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = null;
    }
    return { status: res.status, json, text, headers: res.headers };
  }
}

function getWrongMcq(correct: McqOptionKey): McqOptionKey {
  return correct === 'A' ? 'B' : 'A';
}

function getPartialTf(correct: TfAnswer): TfAnswer {
  // Match a and b, invert c and d -> exactly 2/4 right (2.5 pts in graduated mode)
  return {
    a: correct.a,
    b: correct.b,
    c: !correct.c,
    d: !correct.d,
  };
}

async function run() {
  process.env.DISABLE_RATE_LIMIT = 'true';
  const testDbPath = path.resolve(process.cwd(), 'data', `test-smoke-${Date.now()}.sqlite`);
  const { app, store, ready } = createApp({
    dbPath: testDbPath,
    defaultAccessCode: 'k61tphien',
    defaultAdminPassword: 'TestAdminPassword!',
    sessionSecret: 'smoke-test-secret-key-32-chars-min',
  });
  await ready;

  const server = await new Promise<ReturnType<typeof app.listen>>((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  const port = (server.address() as AddressInfo).port;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const playerA = new CookieClient(baseUrl);
    const playerB = new CookieClient(baseUrl);
    const admin = new CookieClient(baseUrl);

    // 1. Health, direct SPA routes & seed verification
    const health = await playerA.request('/api/health');
    assert.equal(health.status, 200);
    const healthJson = health.json as {
      approvedQuestions: number;
      subjectCounts: SubjectCounts;
      knowledgeCounts: SubjectCounts;
    };
    assert.equal(healthJson.approvedQuestions, 100);
    assert.equal(healthJson.subjectCounts['lich-su-12'], 100);
    assert.equal(healthJson.subjectCounts['dia-ly-12'], 80);
    assert.equal(healthJson.knowledgeCounts['lich-su-12'], 7);
    assert.equal(healthJson.knowledgeCounts['dia-ly-12'], 6);

    for (const spaPath of [
      '/access',
      '/leaderboard',
      '/knowledge',
      '/knowledge/ls12-bai-7',
      '/admin',
      '/quiz/test-id',
      '/results/test-id',
    ]) {
      const spaRes = await playerA.request(spaPath);
      assert.equal(spaRes.status, 200, `Direct GET ${spaPath} should return 200`);
      assert.ok(spaRes.text.includes('<div id="root"></div>'), `Direct GET ${spaPath} should serve SPA HTML`);
    }

    // 2. Access code exact match: reject old code & uppercase variant, accept k61tphien
    for (const badCode of ['THAIPHIEN12', 'K61TPHIEN', 'wrong']) {
      const badLogin = await playerA.request('/api/session', {
        method: 'POST',
        body: JSON.stringify({ accessCode: badCode, displayName: 'Nguyễn An' }),
      });
      assert.equal(badLogin.status, 401, `Access code "${badCode}" must be rejected`);
    }

    // 3. Two distinct players with IDENTICAL displayName get distinct playerIds
    const loginA = await playerA.request('/api/session', {
      method: 'POST',
      body: JSON.stringify({ accessCode: 'k61tphien', displayName: 'Trần Minh Khôi' }),
    });
    assert.equal(loginA.status, 200);
    const idA = (loginA.json as { player: { playerId: string } }).player.playerId;

    const loginB = await playerB.request('/api/session', {
      method: 'POST',
      body: JSON.stringify({ accessCode: 'k61tphien', displayName: 'Trần Minh Khôi' }),
    });
    assert.equal(loginB.status, 200);
    const idB = (loginB.json as { player: { playerId: string } }).player.playerId;
    assert.notEqual(idA, idB, 'Players with duplicate displayName must have distinct playerIds');

    // 4. Regular player blocked from /api/admin/* (including leaderboard & knowledge CMS)
    const playerHitAdmin = await playerA.request('/api/admin/questions');
    assert.equal(playerHitAdmin.status, 401);
    const playerHitAdminLb = await playerA.request('/api/admin/leaderboard');
    assert.equal(playerHitAdminLb.status, 401);
    const playerHitAdminKn = await playerA.request('/api/admin/knowledge');
    assert.equal(playerHitAdminKn.status, 401);
    const playerDelAttempt = await playerA.request('/api/admin/leaderboard/attempts/fake-id', {
      method: 'DELETE',
    });
    assert.equal(playerDelAttempt.status, 401);
    const playerDelPlayer = await playerA.request(`/api/admin/leaderboard/players/${idB}`, {
      method: 'DELETE',
    });
    assert.equal(playerDelPlayer.status, 401);

    // 4b. Geography bank (80 approved) draws strictly Geography questions and rejects count > 80
    const geoOverDraw = await playerA.request('/api/attempts', {
      method: 'POST',
      body: JSON.stringify({ subject: 'dia-ly-12', questionCount: 100 }),
    });
    assert.equal(geoOverDraw.status, 400);

    const geoFullDraw = await playerA.request('/api/attempts', {
      method: 'POST',
      body: JSON.stringify({ subject: 'dia-ly-12', questionCount: 80 }),
    });
    assert.equal(geoFullDraw.status, 201);
    const geoFullData = geoFullDraw.json as ActiveAttemptResponse;
    assert.equal(geoFullData.subject, 'dia-ly-12');
    assert.equal(geoFullData.questions.length, 80);
    assert.equal(new Set(geoFullData.selectedQuestionIds).size, 80);
    assert.ok(geoFullData.questions.every((q) => q.subject === 'dia-ly-12'));

    // 5. Random unique draws for 20, 50, 70, 100 in History with NO answer leakage & strict subject isolation
    const drawOrders: string[][] = [];
    for (const count of [20, 50, 70, 100] as const) {
      const res = await playerA.request('/api/attempts', {
        method: 'POST',
        body: JSON.stringify({ subject: 'lich-su-12', questionCount: count }),
      });
      assert.equal(res.status, 201);
      const data = res.json as ActiveAttemptResponse;
      assert.equal(data.subject, 'lich-su-12');
      assert.equal(data.questions.length, count);
      assert.equal(new Set(data.selectedQuestionIds).size, count, `Duplicate question in ${count}-draw`);
      assert.deepEqual(data.gradedItems, {});
      assert.equal(data.liveStats.score, 0);
      for (const q of data.questions) {
        assert.equal(q.subject, 'lich-su-12', 'History draw leaked non-History question!');
        assert.equal('correctAnswer' in q, false, 'Client question leaked correctAnswer!');
        assert.equal('explanation' in q, false, 'Client question leaked explanation!');
      }
      if (count === 100) drawOrders.push(data.selectedQuestionIds);
    }

    const draw100Second = await playerB.request('/api/attempts', {
      method: 'POST',
      body: JSON.stringify({ subject: 'lich-su-12', questionCount: 100 }),
    });
    assert.equal(draw100Second.status, 201);
    const attempt100B = draw100Second.json as ActiveAttemptResponse;
    assert.notDeepEqual(drawOrders[0], attempt100B.selectedQuestionIds, '100-question draws must shuffle');

    // 6. Interactive quiz instant grading: MCQ right, MCQ wrong, T/F partial, lock & anti-double-score, early finish
    const allSeed = await store.getApprovedQuestions('lich-su-12');
    const byId = new Map(allSeed.map((q) => [q.id, q]));

    const attemptA50 = (
      await playerA.request('/api/attempts', {
        method: 'POST',
        body: JSON.stringify({ subject: 'lich-su-12', questionCount: 50 }),
      })
    ).json as ActiveAttemptResponse;

    // Submitting with 0 answers must return 400 (does not pollute leaderboard)
    const emptySubmit = await playerA.request(`/api/attempts/${attemptA50.attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({}),
    });
    assert.equal(emptySubmit.status, 400);

    const mcqs = attemptA50.questions.filter((q) => q.questionType === 'mcq');
    const tfs = attemptA50.questions.filter((q) => q.questionType === 'true_false');
    assert.ok(mcqs.length >= 2 && tfs.length >= 1, '50-question draw must contain both MCQ and T/F');

    const mcqRight = byId.get(mcqs[0].id)!;
    const mcqWrong = byId.get(mcqs[1].id)!;
    const tfPartial = byId.get(tfs[0].id)!;

    // 6a. Answer MCQ correctly -> immediate +10 pts + explanation
    const ans1Res = await playerA.request(`/api/attempts/${attemptA50.attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ questionId: mcqRight.id, answer: mcqRight.correctAnswer }),
    });
    assert.equal(ans1Res.status, 200);
    const ans1 = ans1Res.json as AnswerQuestionResponse;
    assert.equal(ans1.item.isFullyCorrect, true);
    assert.equal(ans1.item.earnedPoints, 10);
    assert.ok(ans1.item.explanation.length > 0);
    assert.equal(ans1.liveStats.score, 10);
    assert.equal(ans1.liveStats.answeredCount, 1);
    assert.equal(ans1.liveStats.correctCount, 1);
    assert.equal(ans1.liveStats.accuracyPercent, 100);

    // 6b. Re-answering the SAME question MUST be blocked (409) — no changing answer or double points!
    const dupAns = await playerA.request(`/api/attempts/${attemptA50.attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ questionId: mcqRight.id, answer: mcqRight.correctAnswer }),
    });
    assert.equal(dupAns.status, 409);

    // 6c. Answer MCQ wrongly -> immediate +0 pts + reveals correctAnswer & explanation
    const ans2Res = await playerA.request(`/api/attempts/${attemptA50.attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({
        questionId: mcqWrong.id,
        answer: getWrongMcq(mcqWrong.correctAnswer as McqOptionKey),
      }),
    });
    assert.equal(ans2Res.status, 200);
    const ans2 = ans2Res.json as AnswerQuestionResponse;
    assert.equal(ans2.item.isFullyCorrect, false);
    assert.equal(ans2.item.earnedPoints, 0);
    assert.equal(ans2.item.correctAnswer, mcqWrong.correctAnswer);
    assert.equal(ans2.liveStats.score, 10);
    assert.equal(ans2.liveStats.answeredCount, 2);
    assert.equal(ans2.liveStats.wrongCount, 1);
    assert.equal(ans2.liveStats.accuracyPercent, 50);

    // 6d. Incomplete True/False answer (only 2/4 statements) rejected with 400
    const incompleteTf = await playerA.request(`/api/attempts/${attemptA50.attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ questionId: tfPartial.id, answer: { a: true, b: false } }),
    });
    assert.equal(incompleteTf.status, 400);

    // 6e. Complete True/False answer (2/4 right) -> graduated mode awards +2.5 pts immediately
    const ans3Res = await playerA.request(`/api/attempts/${attemptA50.attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({
        questionId: tfPartial.id,
        answer: getPartialTf(tfPartial.correctAnswer as TfAnswer),
      }),
    });
    assert.equal(ans3Res.status, 200);
    const ans3 = ans3Res.json as AnswerQuestionResponse;
    assert.equal(ans3.item.isPartiallyCorrect, true);
    assert.equal(ans3.item.correctStatementsCount, 2);
    assert.equal(ans3.item.earnedPoints, 2.5);
    assert.equal(ans3.liveStats.score, 12.5);
    assert.equal(ans3.liveStats.answeredCount, 3);
    assert.equal(ans3.liveStats.partialCount, 1);

    // 6f. Mid-session reload/resume shows ONLY 3 locked gradedItems, unanswered 47 questions still stripped
    const resumed = await playerA.request(`/api/attempts/${attemptA50.attemptId}`);
    assert.equal(resumed.status, 200);
    const resumedData = resumed.json as ActiveAttemptResponse;
    assert.equal(Object.keys(resumedData.gradedItems).length, 3);
    assert.equal(resumedData.liveStats.score, 12.5);
    assert.equal('correctAnswer' in resumedData.questions[0], false);

    // Cross-player access blocked (403)
    const crossRead = await playerB.request(`/api/attempts/${attemptA50.attemptId}`);
    assert.equal(crossRead.status, 403);

    // 6g. Early finish after 3/50 questions (client sends tampered payload which MUST be ignored)
    const submitA = await playerA.request(`/api/attempts/${attemptA50.attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({ score: 99999, completionTime: 0, answers: {} }),
    });
    assert.equal(submitA.status, 200);
    const gradedA = submitA.json as SubmittedAttemptResponse;
    assert.equal(gradedA.totalQuestions, 3, 'Early finish must record exact answered question count');
    assert.equal(gradedA.items.length, 3, 'Result review must include only answered questions');
    assert.equal(gradedA.correctCount, 1);
    assert.equal(gradedA.partialCount, 1);
    assert.equal(gradedA.wrongCount, 1);
    assert.equal(gradedA.accuracyPoints, 12.5);
    assert.equal(gradedA.score, 12.5);
    assert.equal(gradedA.speedBonus, 0);

    // Double finish rejected (409)
    const doubleSubmit = await playerA.request(`/api/attempts/${attemptA50.attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({}),
    });
    assert.equal(doubleSubmit.status, 409);

    // 7. Player B answers 2 questions correctly (20 pts) and finishes early -> ranks #1 ahead of Player A (12.5 pts)
    const attemptB20 = (
      await playerB.request('/api/attempts', {
        method: 'POST',
        body: JSON.stringify({ subject: 'lich-su-12', questionCount: 20 }),
      })
    ).json as ActiveAttemptResponse;
    for (let i = 0; i < 2; i += 1) {
      const q = byId.get(attemptB20.questions[i].id)!;
      const r = await playerB.request(`/api/attempts/${attemptB20.attemptId}/answer`, {
        method: 'POST',
        body: JSON.stringify({ questionId: q.id, answer: q.correctAnswer }),
      });
      assert.equal(r.status, 200);
    }
    const submitB = await playerB.request(`/api/attempts/${attemptB20.attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({}),
    });
    assert.equal(submitB.status, 200);
    assert.equal((submitB.json as SubmittedAttemptResponse).score, 20);

    // 8. Leaderboard ordering & filters
    const lbAll = (await playerA.request('/api/leaderboard?period=all')).json as {
      entries: LeaderboardEntry[];
    };
    assert.equal(lbAll.entries.length, 2);
    assert.equal(lbAll.entries[0].playerId, idB);
    assert.equal(lbAll.entries[0].totalQuestions, 2);
    assert.equal(lbAll.entries[0].score, 20);
    assert.equal(lbAll.entries[1].playerId, idA);
    assert.equal(lbAll.entries[1].totalQuestions, 3);
    assert.equal(lbAll.entries[1].score, 12.5);
    assert.equal(lbAll.entries[0].isCurrentPlayer, false);
    assert.equal(lbAll.entries[1].isCurrentPlayer, true);

    const lbDay = (await playerA.request('/api/leaderboard?period=day')).json as {
      entries: LeaderboardEntry[];
    };
    assert.equal(lbDay.entries.length, 2);

    // 9. Admin login, CRUD, soft-delete preserving history, export (JSON/CSV/XLSX) & import preview
    const adminLogin = await admin.request('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ password: 'TestAdminPassword!' }),
    });
    assert.equal(adminLogin.status, 200);

    const createdQRes = await admin.request('/api/admin/questions', {
      method: 'POST',
      body: JSON.stringify({
        subject: 'lich-su-12',
        lesson: 'bai-10',
        questionType: 'mcq',
        questionText: 'Câu hỏi kiểm thử tự động về Đại hội VI năm 1986?',
        options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
        correctAnswer: 'B',
        explanation: 'Giải thích kiểm thử.',
        difficulty: 'nhan_biet',
        source: 'bo_sung',
        reviewStatus: 'approved',
      }),
    });
    assert.equal(createdQRes.status, 201);
    const createdQ = (createdQRes.json as { question: Question }).question;
    assert.equal(createdQ.subject, 'lich-su-12');

    // 10. Multi-subject isolation + Lesson-filtered & Question-type-filtered quiz + Geography CRUD
    const geoMcqRes = await admin.request('/api/admin/questions', {
      method: 'POST',
      body: JSON.stringify({
        subject: 'dia-ly-12',
        lesson: 'dia-tu-nhien',
        questionType: 'mcq',
        questionText: '[TEST ONLY] Câu kiểm thử độc lập môn Địa lí 12 (TN)?',
        options: { A: 'Phương án 1', B: 'Phương án 2', C: 'Phương án 3', D: 'Phương án 4' },
        correctAnswer: 'C',
        explanation: 'Câu kiểm thử tạm trong test SQLite.',
        difficulty: 'nhan_biet',
        source: 'bo_sung',
        reviewStatus: 'approved',
      }),
    });
    assert.equal(geoMcqRes.status, 201);
    const geoMcq = (geoMcqRes.json as { question: Question }).question;
    assert.equal(geoMcq.subject, 'dia-ly-12');
    assert.ok(geoMcq.id.startsWith('DL12-'));

    // Cross-subject lesson mismatch must be rejected (400)
    const badLessonRes = await admin.request('/api/admin/questions', {
      method: 'POST',
      body: JSON.stringify({
        subject: 'dia-ly-12',
        lesson: 'bai-7',
        questionType: 'mcq',
        questionText: 'Sai phân loại bài học',
        options: { A: '1', B: '2', C: '3', D: '4' },
        correctAnswer: 'A',
        explanation: 'Sai môn.',
        difficulty: 'nhan_biet',
        source: 'bo_sung',
        reviewStatus: 'approved',
      }),
    });
    assert.equal(badLessonRes.status, 400);

    // Lesson-filtered & QuestionType-filtered Geography practice (dia-lam-thuy-san, true_false only!)
    const geoAllSeed = await store.getApprovedQuestions('dia-ly-12');
    const geoById = new Map(geoAllSeed.map((q) => [q.id, q]));

    const geoAttemptRes = await playerA.request('/api/attempts', {
      method: 'POST',
      body: JSON.stringify({
        subject: 'dia-ly-12',
        lesson: 'dia-lam-thuy-san',
        questionType: 'true_false',
        questionCount: 4,
        knowledgeLessonId: 'dl12-lam-thuy-san',
      }),
    });
    assert.equal(geoAttemptRes.status, 201);
    const geoAttempt = geoAttemptRes.json as ActiveAttemptResponse;
    assert.equal(geoAttempt.subject, 'dia-ly-12');
    assert.equal(geoAttempt.lessonFilter, 'dia-lam-thuy-san');
    assert.equal(geoAttempt.questionTypeFilter, 'true_false');
    assert.equal(geoAttempt.knowledgeLessonId, 'dl12-lam-thuy-san');
    assert.equal(geoAttempt.questions.length, 4);
    for (const q of geoAttempt.questions) {
      assert.equal(q.subject, 'dia-ly-12', 'Geography draw leaked non-Geography question!');
      assert.equal(q.lesson, 'dia-lam-thuy-san', 'Lesson filter leaked another lesson!');
      assert.equal(q.questionType, 'true_false', 'Question type filter leaked MCQ!');
    }

    for (let i = 0; i < 2; i += 1) {
      const q = geoAttempt.questions[i];
      const fullQ = geoById.get(q.id)!;
      const ansRes = await playerA.request(`/api/attempts/${geoAttempt.attemptId}/answer`, {
        method: 'POST',
        body: JSON.stringify({ questionId: q.id, answer: fullQ.correctAnswer }),
      });
      assert.equal(ansRes.status, 200);
    }
    const geoSubmit = await playerA.request(`/api/attempts/${geoAttempt.attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({}),
    });
    assert.equal(geoSubmit.status, 200);
    const geoSubmitted = geoSubmit.json as SubmittedAttemptResponse;
    assert.equal(geoSubmitted.subject, 'dia-ly-12');
    assert.equal(geoSubmitted.lessonFilter, 'dia-lam-thuy-san');
    assert.equal(geoSubmitted.knowledgeLessonId, 'dl12-lam-thuy-san');
    assert.equal(geoSubmitted.score, 20);

    // Player A completes one MORE History attempt so Player A has 3 total attempts (2 History + 1 Geo)
    const attemptAExtra = (
      await playerA.request('/api/attempts', {
        method: 'POST',
        body: JSON.stringify({ subject: 'lich-su-12', questionCount: 20 }),
      })
    ).json as ActiveAttemptResponse;
    const firstQExtra = byId.get(attemptAExtra.questions[0].id) ?? createdQ;
    await playerA.request(`/api/attempts/${attemptAExtra.attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ questionId: firstQExtra.id, answer: firstQExtra.correctAnswer }),
    });
    const submitAExtra = await playerA.request(`/api/attempts/${attemptAExtra.attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({}),
    });
    assert.equal(submitAExtra.status, 200);

    // Verify public leaderboard subject filtering
    const lbGeo = (await playerA.request('/api/leaderboard?period=all&subject=dia-ly-12')).json as {
      entries: LeaderboardEntry[];
    };
    assert.equal(lbGeo.entries.length, 1);
    assert.equal(lbGeo.entries[0].subject, 'dia-ly-12');
    assert.equal(lbGeo.entries[0].playerId, idA);

    const lbHist = (await playerA.request('/api/leaderboard?period=all&subject=lich-su-12')).json as {
      entries: LeaderboardEntry[];
    };
    assert.equal(lbHist.entries.length, 3);
    assert.ok(lbHist.entries.every((e) => e.subject === 'lich-su-12'));

    const lbAllSubjects = (await playerA.request('/api/leaderboard?period=all&subject=all')).json as {
      entries: LeaderboardEntry[];
    };
    assert.equal(lbAllSubjects.entries.length, 4);

    // 11. Admin Leaderboard Management: search, filter, delete 1 attempt, delete ALL of a player
    const adminLbAll = await admin.request('/api/admin/leaderboard?subject=all&search=Trần Minh Khôi');
    assert.equal(adminLbAll.status, 200);
    const adminLbData = adminLbAll.json as {
      entries: LeaderboardEntry[];
      players: AdminLeaderboardPlayerSummary[];
    };
    assert.equal(adminLbData.entries.length, 4);
    assert.equal(adminLbData.players.length, 2);

    const adminLbGeo = await admin.request('/api/admin/leaderboard?subject=dia-ly-12');
    assert.equal(adminLbGeo.status, 200);
    assert.equal((adminLbGeo.json as { entries: LeaderboardEntry[] }).entries.length, 1);

    // 11a. Delete 1 single attempt (attemptAExtra) -> only that attempt vanishes
    const delOneRes = await admin.request(
      `/api/admin/leaderboard/attempts/${encodeURIComponent(attemptAExtra.attemptId)}`,
      { method: 'DELETE' },
    );
    assert.equal(delOneRes.status, 200);
    assert.equal((delOneRes.json as { deletedCount: number }).deletedCount, 1);

    const lbAfterOneDel = (await playerA.request('/api/leaderboard?period=all&subject=all')).json as {
      entries: LeaderboardEntry[];
    };
    assert.equal(lbAfterOneDel.entries.length, 3);
    assert.equal(
      lbAfterOneDel.entries.some((e) => e.attemptId === attemptAExtra.attemptId),
      false,
      'Deleted single attempt must not reappear on leaderboard',
    );
    assert.equal(
      lbAfterOneDel.entries.some((e) => e.attemptId === attemptA50.attemptId),
      true,
      'Other attempt of same player must remain after single-attempt deletion',
    );

    // 11b. Delete ALL achievements of Player A across all subjects -> removes attemptA50 + geoAttempt, keeps Player B
    const delAllPlayerARes = await admin.request(
      `/api/admin/leaderboard/players/${encodeURIComponent(idA)}?subject=all`,
      { method: 'DELETE' },
    );
    assert.equal(delAllPlayerARes.status, 200);
    assert.equal((delAllPlayerARes.json as { deletedCount: number }).deletedCount, 2);

    const lbAfterPlayerDel = (await playerA.request('/api/leaderboard?period=all&subject=all')).json as {
      entries: LeaderboardEntry[];
    };
    assert.equal(lbAfterPlayerDel.entries.length, 1);
    assert.equal(lbAfterPlayerDel.entries[0].playerId, idB, 'Only Player B should remain on leaderboard');

    const lbGeoAfterDel = (await playerA.request('/api/leaderboard?period=all&subject=dia-ly-12')).json as {
      entries: LeaderboardEntry[];
    };
    assert.equal(lbGeoAfterDel.entries.length, 0);

    // Confirm Player A's personal history (/api/attempts/me) no longer shows deleted submitted attempts
    const myAttemptsAfterDel = (await playerA.request('/api/attempts/me')).json as {
      recentAttempts: { attemptId: string }[];
    };
    assert.equal(myAttemptsAfterDel.recentAttempts.length, 0);

    // Confirm question bank is completely intact after leaderboard deletions
    const healthAfterDel = (await playerA.request('/api/health')).json as {
      subjectCounts: SubjectCounts;
    };
    assert.equal(healthAfterDel.subjectCounts['lich-su-12'], 101); // 100 seed + 1 createdQ
    assert.equal(healthAfterDel.subjectCounts['dia-ly-12'], 81); // 80 seed + 1 geoMcq

    // Soft-delete question used in attemptB20 -> history & leaderboard MUST stay intact
    const firstBId = attemptB20.questions[0].id;
    const delRes = await admin.request(`/api/admin/questions/${encodeURIComponent(firstBId)}`, {
      method: 'DELETE',
    });
    assert.equal(delRes.status, 200);

    const reviewAfterDelete = await playerB.request(`/api/attempts/${attemptB20.attemptId}`);
    assert.equal(reviewAfterDelete.status, 200);
    assert.equal((reviewAfterDelete.json as SubmittedAttemptResponse).items.length, 2);

    const expJson = await admin.request('/api/admin/questions/export?format=json&subject=dia-ly-12');
    assert.equal(expJson.status, 200);
    assert.equal((expJson.json as Question[]).length, 84); // 80 approved + 3 needs_review + 1 geoMcq

    // 12. Knowledge Hub Student Visibility + Progress/Bookmark + Admin Versioned CMS
    const histHubRes = await playerA.request('/api/knowledge?subject=lich-su-12');
    assert.equal(histHubRes.status, 200);
    const histHub = histHubRes.json as KnowledgeHubResponse;
    assert.equal(histHub.lessons.length, 7, 'Students must only see 7 Published History lessons');
    assert.equal(histHub.lessons.some((l) => l.id === 'ls12-bai-1-2-nen'), false, 'Reviewed lesson must be hidden');

    const geoHubRes = await playerA.request('/api/knowledge?subject=dia-ly-12');
    assert.equal(geoHubRes.status, 200);
    const geoHub = geoHubRes.json as KnowledgeHubResponse;
    assert.equal(geoHub.lessons.length, 6, 'Students must only see 6 Published Geography lessons');
    assert.equal(geoHub.lessons.some((l) => l.id === 'dl12-tu-nhien-nen'), false, 'Draft lesson must be hidden');

    // Direct access to Draft/Reviewed lessons returns 404
    assert.equal((await playerA.request('/api/knowledge/lessons/dl12-tu-nhien-nen')).status, 404);
    assert.equal((await playerA.request('/api/knowledge/lessons/ls12-bai-1-2-nen')).status, 404);

    // Toggle progress & bookmark for playerA -> does not affect playerB
    const progRes = await playerA.request('/api/knowledge/lessons/dl12-do-thi-hoa/progress', {
      method: 'PATCH',
      body: JSON.stringify({ isCompleted: true, isBookmarked: true }),
    });
    assert.equal(progRes.status, 200);
    const detailA = (await playerA.request('/api/knowledge/lessons/dl12-do-thi-hoa')).json as {
      lesson: KnowledgeLessonDetail;
    };
    assert.equal(detailA.lesson.isCompleted, true);
    assert.equal(detailA.lesson.isBookmarked, true);
    assert.equal(detailA.lesson.questionCounts.total, 10);
    const detailB = (await playerB.request('/api/knowledge/lessons/dl12-do-thi-hoa')).json as {
      lesson: KnowledgeLessonDetail;
    };
    assert.equal(detailB.lesson.isCompleted, false);
    assert.equal(detailB.lesson.isBookmarked, false);

    // Admin CMS: create chapter + Draft lesson -> Reviewed -> Published -> Edit creates new Draft without clobbering live!
    const newChRes = await admin.request('/api/admin/knowledge/chapters', {
      method: 'POST',
      body: JSON.stringify({
        subject: 'dia-ly-12',
        title: 'Chương kiểm thử CMS',
        description: 'Mô tả tạm',
        sortOrder: 99,
      }),
    });
    assert.equal(newChRes.status, 201);
    const newCh = (newChRes.json as { chapter: KnowledgeChapter }).chapter;

    const newLsRes = await admin.request('/api/admin/knowledge/lessons', {
      method: 'POST',
      body: JSON.stringify({
        subject: 'dia-ly-12',
        chapterId: newCh.id,
        lessonKey: 'dia-khac',
        title: 'Bài CMS v1',
        summary: 'Tóm tắt v1',
        importance: 'kien_thuc_nen',
        sourceNote: 'Kiểm thử',
        contentMd: '## Nội dung gốc v1 đã duyệt',
        status: 'draft',
      }),
    });
    assert.equal(newLsRes.status, 201);
    const newLs = (newLsRes.json as { lesson: AdminKnowledgeLesson }).lesson;
    assert.equal(newLs.status, 'draft');
    assert.equal((await playerA.request(`/api/knowledge/lessons/${newLs.id}`)).status, 404);

    // Mark Reviewed -> still hidden from students
    const revStep = await admin.request(`/api/admin/knowledge/lessons/${newLs.id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'reviewed' }),
    });
    assert.equal(revStep.status, 200);
    assert.equal((await playerA.request(`/api/knowledge/lessons/${newLs.id}`)).status, 404);

    // Publish -> now visible to students with v1 text
    const pubStep = await admin.request(`/api/admin/knowledge/lessons/${newLs.id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'published' }),
    });
    assert.equal(pubStep.status, 200);
    const liveV1 = await playerA.request(`/api/knowledge/lessons/${newLs.id}`);
    assert.equal(liveV1.status, 200);
    assert.ok((liveV1.json as { lesson: KnowledgeLessonDetail }).lesson.contentMd.includes('Nội dung gốc v1'));

    // Edit Published lesson -> creates new Draft revision WITHOUT overwriting live published content!
    const editPub = await admin.request(`/api/admin/knowledge/lessons/${newLs.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        subject: 'dia-ly-12',
        chapterId: newCh.id,
        lessonKey: 'dia-khac',
        title: 'Bài CMS bản nháp mới',
        summary: 'Tóm tắt mới chưa đăng',
        importance: 'trong_tam',
        sourceNote: 'Kiểm thử',
        sortOrder: 10,
        contentMd: '## Nội dung bản nháp CHƯA ĐƯỢC CÔNG KHAI',
        changeNote: 'Thử nghiệm tạo bản nháp từ bài đã công khai',
      }),
    });
    assert.equal(editPub.status, 200);
    const editedLs = (editPub.json as { lesson: AdminKnowledgeLesson }).lesson;
    assert.equal(editedLs.status, 'draft');
    assert.equal(editedLs.isPublished, true);
    assert.equal(editedLs.hasUnpublishedChanges, true);

    // Students MUST still see the original published v1 content!
    const liveStillV1 = (await playerA.request(`/api/knowledge/lessons/${newLs.id}`)).json as {
      lesson: KnowledgeLessonDetail;
    };
    assert.equal(liveStillV1.lesson.title, 'Bài CMS v1');
    assert.ok(liveStillV1.lesson.contentMd.includes('Nội dung gốc v1'));
    assert.equal(liveStillV1.lesson.contentMd.includes('CHƯA ĐƯỢC CÔNG KHAI'), false);

    // Publish new draft -> now students see updated content
    const pubStep2 = await admin.request(`/api/admin/knowledge/lessons/${newLs.id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'published' }),
    });
    assert.equal(pubStep2.status, 200);
    const liveV2 = (await playerA.request(`/api/knowledge/lessons/${newLs.id}`)).json as {
      lesson: KnowledgeLessonDetail;
    };
    assert.ok(liveV2.lesson.contentMd.includes('CHƯA ĐƯỢC CÔNG KHAI'));

    // Version history & restore back to v1 draft (still keeping v2 live until published!)
    const versRes = await admin.request(`/api/admin/knowledge/lessons/${newLs.id}/versions`);
    assert.equal(versRes.status, 200);
    const versions = (versRes.json as { versions: KnowledgeLessonVersion[] }).versions;
    assert.ok(versions.length >= 4);
    const v1Row = versions.find((v) => v.versionNumber === 1)!;
    const restoreRes = await admin.request(
      `/api/admin/knowledge/lessons/${newLs.id}/versions/${v1Row.versionId}/restore`,
      { method: 'POST' },
    );
    assert.equal(restoreRes.status, 200);
    const restored = (restoreRes.json as { lesson: AdminKnowledgeLesson }).lesson;
    assert.equal(restored.title, 'Bài CMS v1');
    assert.equal(restored.status, 'draft');
    assert.equal(restored.hasUnpublishedChanges, true);

    // Delete chapter with lesson inside must fail (400), then delete lesson & chapter succeeds
    assert.equal(
      (await admin.request(`/api/admin/knowledge/chapters/${newCh.id}`, { method: 'DELETE' })).status,
      400,
    );
    assert.equal(
      (await admin.request(`/api/admin/knowledge/lessons/${newLs.id}`, { method: 'DELETE' })).status,
      200,
    );
    assert.equal(
      (await admin.request(`/api/admin/knowledge/chapters/${newCh.id}`, { method: 'DELETE' })).status,
      200,
    );
    const expCsv = await admin.request('/api/admin/questions/export?format=csv');
    assert.equal(expCsv.status, 200);
    assert.ok(expCsv.text.includes('questionText'));
    const expXlsx = await fetch(`${baseUrl}/api/admin/questions/export?format=xlsx`, {
      headers: {
        cookie: Array.from(
          (admin as unknown as { cookies: Map<string, string> }).cookies.entries(),
        )
          .map(([k, v]) => `${k}=${v}`)
          .join('; '),
      },
    });
    assert.equal(expXlsx.status, 200);
    const xlsxBuf = Buffer.from(await expXlsx.arrayBuffer());
    assert.ok(xlsxBuf.length > 1000);

    const formPreview = new FormData();
    formPreview.append(
      'file',
      new Blob([JSON.stringify([createdQ])], { type: 'application/json' }),
      'update.json',
    );
    const previewRes = await admin.request('/api/admin/questions/import/preview?defaultSubject=lich-su-12', {
      method: 'POST',
      body: formPreview,
    });
    assert.equal(previewRes.status, 200);
    assert.equal((previewRes.json as { updateCount: number; errorCount: number }).updateCount, 1);
    assert.equal((previewRes.json as { updateCount: number; errorCount: number }).errorCount, 0);

    console.log('ALL THAI PHIEN QUIZ HUB MULTI-SUBJECT & ADMIN LEADERBOARD SMOKE TESTS PASSED!');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await store.close();
    for (const suffix of ['', '-wal', '-shm']) {
      const f = `${testDbPath}${suffix}`;
      if (fs.existsSync(f)) fs.unlinkSync(f);
    }
  }
}

run().catch((err) => {
  console.error('SMOKE TEST FAILED:', err);
  process.exit(1);
});
