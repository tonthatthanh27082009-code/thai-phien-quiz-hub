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
] as const;

const NEW_TABLES = ['notifications', 'notification_reads', 'player_subject_activity'] as const;

async function main() {
  loadAppEnv();
  const migrationUrl = (process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || '').trim();
  if (!migrationUrl) {
    console.error('[ERROR] Missing DATABASE_URL_UNPOOLED / DATABASE_URL.');
    process.exit(1);
  }

  const sqlPath = path.resolve(process.cwd(), 'migrations', '002_create_notifications.sql');
  const migrationSql = fs.readFileSync(sqlPath, 'utf8');
  const info = describePgConnectionSafe(migrationUrl);
  console.log(
    `[MIGRATE] Target PostgreSQL: host=${info.host} db=${info.database} mode=${info.pooled ? 'pooled' : 'direct'}`,
  );

  const pool = new Pool(buildPgPoolConfig(migrationUrl));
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
      console.log('[MIGRATE] Applied migrations/002_create_notifications.sql inside transaction.');
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw err;
    } finally {
      client.release();
    }

    // Verify all 9 existing tables lost zero rows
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

    console.log('[VERIFY] Existing 9 tables BEFORE migration:', beforeCounts);
    console.log('[VERIFY] Existing 9 tables AFTER  migration:', afterCounts);

    for (const table of NEW_TABLES) {
      const [colsRes, idxRes, conRes, countRes] = await Promise.all([
        pool.query<{ column_name: string; data_type: string }>(
          `SELECT column_name, data_type
           FROM information_schema.columns
           WHERE table_schema = 'public' AND table_name = $1
           ORDER BY ordinal_position`,
          [table],
        ),
        pool.query<{ indexname: string }>(
          `SELECT indexname FROM pg_indexes
           WHERE schemaname = 'public' AND tablename = $1
           ORDER BY indexname`,
          [table],
        ),
        pool.query<{ conname: string; contype: string }>(
          `SELECT conname, contype FROM pg_constraint
           WHERE conrelid = ('public.' || $1)::regclass
           ORDER BY conname`,
          [table],
        ),
        pool.query<{ total: string }>(`SELECT COUNT(*) AS total FROM ${table}`),
      ]);
      console.log(
        `[VERIFY] ${table} (rows=${Number(countRes.rows[0]?.total ?? 0)}):`,
        `cols=[${colsRes.rows.map((c) => `${c.column_name}:${c.data_type}`).join(', ')}]`,
        `idx=[${idxRes.rows.map((i) => i.indexname).join(', ')}]`,
        `constraints=[${conRes.rows.map((c) => `${c.conname}(${c.contype})`).join(', ')}]`,
      );
    }
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('[MIGRATE FAILED]', err instanceof Error ? err.message : err);
  process.exit(1);
});
