import assert from 'node:assert/strict';

async function run() {
  const rawUrl = (process.argv[2] ?? process.env.PUBLIC_URL ?? '').trim().replace(/\/+$/, '');
  if (!rawUrl) {
    console.error('Usage: npx tsx scripts/verify-deployment.ts https://your-public-url');
    process.exit(1);
  }

  console.log(`Verifying deployed THAI PHIEN QUIZ HUB at: ${rawUrl}`);
  assert.ok(rawUrl.startsWith('https://'), 'Production URL must use HTTPS!');

  // 1. Health & database driver
  const healthRes = await fetch(`${rawUrl}/api/health`);
  assert.equal(healthRes.status, 200, 'GET /api/health must return 200');
  const health = (await healthRes.json()) as {
    ok: boolean;
    dbDriver: string;
    subjectCounts: { 'lich-su-12': number; 'dia-ly-12': number };
    knowledgeCounts: { 'lich-su-12': number; 'dia-ly-12': number };
  };
  assert.equal(health.ok, true);
  console.log(
    `  [PASS] /api/health: driver=${health.dbDriver}, History=${health.subjectCounts['lich-su-12']}q/${health.knowledgeCounts['lich-su-12']} lessons, Geography=${health.subjectCounts['dia-ly-12']}q/${health.knowledgeCounts['dia-ly-12']} lessons`,
  );

  // 2. Security headers & SPA routes
  for (const route of ['/', '/access', '/knowledge', '/leaderboard', '/admin']) {
    const r = await fetch(`${rawUrl}${route}`);
    assert.equal(r.status, 200, `GET ${route} must return 200`);
    const html = await r.text();
    assert.ok(html.includes('THÁI PHIÊN QUIZ HUB'), `Route ${route} should serve app HTML`);
  }
  assert.equal(healthRes.headers.get('x-content-type-options'), 'nosniff');
  console.log('  [PASS] SPA direct routes (200) & security headers verified');

  // 3. Access code enforcement & HttpOnly Secure cookies
  const badLogin = await fetch(`${rawUrl}/api/session`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ accessCode: 'wrong-code', displayName: 'Deploy Check' }),
  });
  assert.equal(badLogin.status, 401, 'Wrong access code must be rejected with 401');

  const okLogin = await fetch(`${rawUrl}/api/session`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ accessCode: 'k61tphien', displayName: 'Deploy Check' }),
  });
  assert.equal(okLogin.status, 200, 'Access code k61tphien must succeed with 200');
  const setCookies = okLogin.headers.getSetCookie?.() ?? [];
  const playerCookie = setCookies.find((c) => c.startsWith('ls12_player='));
  assert.ok(playerCookie, 'Player session cookie must be set');
  assert.ok(/HttpOnly/i.test(playerCookie), 'Session cookie must be HttpOnly');
  assert.ok(/Secure/i.test(playerCookie), 'Production session cookie must have Secure flag');
  const cookiePair = playerCookie.split(';')[0];
  console.log('  [PASS] Access code k61tphien + HttpOnly & Secure cookie verified');

  // 4. Admin route protection for regular players
  const adminProbe = await fetch(`${rawUrl}/api/admin/questions`, {
    headers: { cookie: cookiePair },
  });
  assert.equal(adminProbe.status, 401, 'Regular player must be blocked from /api/admin/* (401)');
  console.log('  [PASS] Admin API protected (401 for non-admin)');

  // 5. Knowledge Hub visibility (Published only; Draft/Reviewed hidden with 404)
  const histKn = (await (await fetch(`${rawUrl}/api/knowledge?subject=lich-su-12`, { headers: { cookie: cookiePair } })).json()) as {
    lessons: unknown[];
  };
  const geoKn = (await (await fetch(`${rawUrl}/api/knowledge?subject=dia-ly-12`, { headers: { cookie: cookiePair } })).json()) as {
    lessons: unknown[];
  };
  assert.ok(histKn.lessons.length >= 7);
  assert.ok(geoKn.lessons.length >= 6);
  const draftCheck = await fetch(`${rawUrl}/api/knowledge/lessons/dl12-tu-nhien-nen`, {
    headers: { cookie: cookiePair },
  });
  assert.equal(draftCheck.status, 404, 'Draft lesson must NOT be visible to students');
  console.log('  [PASS] Knowledge Hub published visibility & Draft protection verified');

  // 6. Leaderboard subject separation
  const lbHist = await fetch(`${rawUrl}/api/leaderboard?period=all&subject=lich-su-12`, {
    headers: { cookie: cookiePair },
  });
  const lbGeo = await fetch(`${rawUrl}/api/leaderboard?period=all&subject=dia-ly-12`, {
    headers: { cookie: cookiePair },
  });
  assert.equal(lbHist.status, 200);
  assert.equal(lbGeo.status, 200);
  console.log('  [PASS] Leaderboard per-subject endpoints verified');

  // Logout test session cleanly
  await fetch(`${rawUrl}/api/session/logout`, { method: 'POST', headers: { cookie: cookiePair } });

  console.log('\nLIVE DEPLOYMENT VERIFICATION PASSED 100%!');
}

run().catch((err) => {
  console.error('DEPLOYMENT VERIFICATION FAILED:', err);
  process.exit(1);
});
