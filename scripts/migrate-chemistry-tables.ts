import fs from 'node:fs';
import path from 'node:path';
import { Pool } from 'pg';
import { describePgConnectionSafe, loadAppEnv } from '../server/loadEnv.js';
import { buildPgPoolConfig } from '../server/pgDb.js';

const EXISTING_TABLES = [
  'app_settings',
  'players',
  'questions',
  'attempts',
  'knowledge_chapters',
  'knowledge_lessons',
  'knowledge_lesson_versions',
  'player_lesson_progress',
  'student_feedback',
  'notifications',
  'notification_reads',
  'player_subject_activity',
] as const;

async function main() {
  loadAppEnv();
  const targetUrl = (
    process.env.MIGRATION_TARGET_URL ||
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.DATABASE_URL ||
    ''
  ).trim();
  if (!targetUrl) {
    console.error('[ERROR] Missing MIGRATION_TARGET_URL / DATABASE_URL_UNPOOLED / DATABASE_URL.');
    process.exit(1);
  }

  const sqlPath = path.resolve(process.cwd(), 'migrations', '003_add_chemistry_and_essays.sql');
  const migrationSql = fs.readFileSync(sqlPath, 'utf8');
  const info = describePgConnectionSafe(targetUrl);
  console.log(
    `[MIGRATE-003] Target PostgreSQL: host=${info.host} db=${info.database} mode=${info.pooled ? 'pooled' : 'direct'}`,
  );

  const pool = new Pool(buildPgPoolConfig(targetUrl));
  try {
    const beforeCounts: Record<string, number> = {};
    for (const table of EXISTING_TABLES) {
      const res = await pool.query<{ total: string }>(`SELECT COUNT(*) AS total FROM ${table}`);
      beforeCounts[table] = Number(res.rows[0]?.total ?? 0);
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(migrationSql);
      await client.query('COMMIT');
      console.log('[MIGRATE-003] Applied migrations/003_add_chemistry_and_essays.sql inside transaction.');
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw err;
    } finally {
      client.release();
    }

    const afterCounts: Record<string, number> = {};
    for (const table of EXISTING_TABLES) {
      const res = await pool.query<{ total: string }>(`SELECT COUNT(*) AS total FROM ${table}`);
      afterCounts[table] = Number(res.rows[0]?.total ?? 0);
      if (afterCounts[table] < beforeCounts[table]) {
        throw new Error(
          `Row count decreased on ${table}: before=${beforeCounts[table]}, after=${afterCounts[table]}`,
        );
      }
    }

    console.log('[VERIFY] Existing 12 tables BEFORE migration:', beforeCounts);
    console.log('[VERIFY] Existing 12 tables AFTER  migration:', afterCounts);

    const [qCols, essayCols, progCols] = await Promise.all([
      pool.query<{ column_name: string }>(
        `SELECT column_name FROM information_schema.columns
         WHERE table_schema = 'public' AND table_name = 'questions'
           AND column_name IN ('short_answer_config_json', 'media_json')
         ORDER BY column_name`,
      ),
      pool.query<{ column_name: string }>(
        `SELECT column_name FROM information_schema.columns
         WHERE table_schema = 'public' AND table_name = 'chemistry_essays'
         ORDER BY ordinal_position`,
      ),
      pool.query<{ column_name: string }>(
        `SELECT column_name FROM information_schema.columns
         WHERE table_schema = 'public' AND table_name = 'player_essay_progress'
         ORDER BY ordinal_position`,
      ),
    ]);

    console.log('[VERIFY] questions new cols:', qCols.rows.map((r) => r.column_name).join(', '));
    console.log('[VERIFY] chemistry_essays cols:', essayCols.rows.map((r) => r.column_name).join(', '));
    console.log('[VERIFY] player_essay_progress cols:', progCols.rows.map((r) => r.column_name).join(', '));
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('[MIGRATE-003 FAILED]', err instanceof Error ? err.message : err);
  process.exit(1);
});
