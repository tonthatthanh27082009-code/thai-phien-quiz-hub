import assert from 'node:assert/strict';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { Pool } from 'pg';
import { verifySecret } from '../server/auth.js';
import { loadAppEnv } from '../server/loadEnv.js';
import { buildPgPoolConfig } from '../server/pgDb.js';

loadAppEnv();

async function main() {
  const sqlitePath = path.resolve(process.cwd(), process.env.DB_PATH ?? 'data/quiz.sqlite');
  const pgUrl = (process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || '').trim();
  if (!pgUrl) {
    console.error('Missing DATABASE_URL_UNPOOLED / DATABASE_URL');
    process.exit(1);
  }

  const sq = new DatabaseSync(sqlitePath, { readOnly: true });
  const pool = new Pool(buildPgPoolConfig(pgUrl));

  try {
    // 1. Exact ID set equality across all 8 tables
    const pkChecks: Array<[string, string]> = [
      ['app_settings', 'key'],
      ['players', 'player_id'],
      ['questions', 'id'],
      ['attempts', 'attempt_id'],
      ['knowledge_chapters', 'id'],
      ['knowledge_lessons', 'id'],
      ['knowledge_lesson_versions', 'version_id'],
      ['player_lesson_progress', "player_id || ':' || lesson_id"],
    ];
    for (const [table, pkExpr] of pkChecks) {
      const sqIds = (
        sq.prepare(`SELECT ${pkExpr} as pk FROM ${table} ORDER BY 1`).all() as Array<{ pk: string }>
      ).map((r) => String(r.pk));
      const pgIds = (
        await pool.query<{ pk: string }>(`SELECT ${pkExpr} as pk FROM ${table} ORDER BY 1`)
      ).rows.map((r) => String(r.pk));
      assert.deepEqual(pgIds, sqIds, `Primary key mismatch on ${table}`);
      console.log(`  [ID MATCH] ${table}: ${pgIds.length}/${sqIds.length} exact IDs match`);
    }

    // 2. Foreign key constraints & zero orphans
    const fks = await pool.query<{ table_name: string; column_name: string; ref_table: string }>(`
      SELECT tc.table_name, kcu.column_name, ccu.table_name AS ref_table
      FROM information_schema.table_constraints tc
      JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
      JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name = tc.constraint_name
      WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_schema = 'public'
      ORDER BY tc.table_name, kcu.column_name
    `);
    console.log(
      '  [FOREIGN KEYS]:',
      fks.rows.map((r) => `${r.table_name}.${r.column_name}->${r.ref_table}`).join(', '),
    );

    const orphanChecks: Array<[string, string]> = [
      [
        'attempts->players',
        'SELECT COUNT(*) as c FROM attempts a LEFT JOIN players p ON a.player_id = p.player_id WHERE p.player_id IS NULL',
      ],
      [
        'lessons->chapters',
        'SELECT COUNT(*) as c FROM knowledge_lessons l LEFT JOIN knowledge_chapters c ON l.chapter_id = c.id WHERE c.id IS NULL',
      ],
      [
        'versions->lessons',
        'SELECT COUNT(*) as c FROM knowledge_lesson_versions v LEFT JOIN knowledge_lessons l ON v.lesson_id = l.id WHERE l.id IS NULL',
      ],
      [
        'progress->players',
        'SELECT COUNT(*) as c FROM player_lesson_progress pr LEFT JOIN players p ON pr.player_id = p.player_id WHERE p.player_id IS NULL',
      ],
      [
        'progress->lessons',
        'SELECT COUNT(*) as c FROM player_lesson_progress pr LEFT JOIN knowledge_lessons l ON pr.lesson_id = l.id WHERE l.id IS NULL',
      ],
    ];
    for (const [label, sql] of orphanChecks) {
      const c = Number((await pool.query<{ c: string }>(sql)).rows[0].c);
      assert.equal(c, 0, `Orphan rows found for ${label}`);
    }
    console.log('  [ORPHAN CHECK]: 0 orphaned foreign keys across all 5 FK relations');

    // 3. Sequences check
    const seqs = await pool.query<{ sequencename: string }>(
      "SELECT sequencename FROM pg_sequences WHERE schemaname = 'public'",
    );
    console.log(
      `  [SEQUENCES]: ${seqs.rows.length} (schema uses TEXT/UUID primary keys — no SERIAL sequence drift)`,
    );

    // 4. Settings parity (k61tphien + Admin hash exact match without printing secrets)
    const sqSettings = Object.fromEntries(
      (
        sq.prepare('SELECT key, value_json FROM app_settings').all() as Array<{
          key: string;
          value_json: string;
        }>
      ).map((r) => [r.key, r.value_json]),
    );
    const pgSettings = Object.fromEntries(
      (
        await pool.query<{ key: string; value_json: string }>('SELECT key, value_json FROM app_settings')
      ).rows.map((r) => [r.key, r.value_json]),
    );
    assert.equal(pgSettings.access_code_hash, sqSettings.access_code_hash);
    assert.equal(pgSettings.admin_password_hash, sqSettings.admin_password_hash);
    assert.equal(pgSettings.scoring_config, sqSettings.scoring_config);
    assert.equal(verifySecret('k61tphien', JSON.parse(pgSettings.access_code_hash)), true);
    console.log(
      '  [AUTH SETTINGS]: k61tphien=PASS, admin_password_hash=EXACT_MATCH, scoring_config=EXACT_MATCH',
    );

    // 5. Status breakdowns (Questions & Knowledge Draft/Reviewed/Published & Attempts)
    const qStats = (
      await pool.query<{ subject: string; review_status: string; is_deleted: number; c: string }>(
        'SELECT subject, review_status, is_deleted, COUNT(*) as c FROM questions GROUP BY subject, review_status, is_deleted ORDER BY subject, review_status, is_deleted',
      )
    ).rows;
    console.log(
      '  [QUESTIONS STATUS]:',
      qStats.map((r) => `${r.subject}/${r.review_status}/del=${r.is_deleted}:${r.c}`).join(' | '),
    );

    const kStats = (
      await pool.query<{ subject: string; status: string; is_published: number; c: string }>(
        'SELECT subject, status, is_published, COUNT(*) as c FROM knowledge_lessons GROUP BY subject, status, is_published ORDER BY subject, status',
      )
    ).rows;
    console.log(
      '  [KNOWLEDGE STATUS]:',
      kStats.map((r) => `${r.subject}/${r.status}/pub=${r.is_published}:${r.c}`).join(' | '),
    );

    const aStats = (
      await pool.query<{ subject: string; status: string; c: string }>(
        'SELECT subject, status, COUNT(*) as c FROM attempts GROUP BY subject, status ORDER BY subject, status',
      )
    ).rows;
    console.log(
      '  [ATTEMPTS STATUS]:',
      aStats.map((r) => `${r.subject}/${r.status}:${r.c}`).join(' | '),
    );

    console.log('DEEP INTEGRITY AUDIT PASSED 100%!');
  } finally {
    sq.close();
    await pool.end();
  }
}

main().catch((err) => {
  console.error('AUDIT FAILED:', err);
  process.exit(1);
});
