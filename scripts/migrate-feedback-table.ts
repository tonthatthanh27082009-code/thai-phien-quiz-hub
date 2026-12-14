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
] as const;

async function main() {
  loadAppEnv();
  const migrationUrl = (process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || '').trim();
  if (!migrationUrl) {
    console.error('[ERROR] Missing DATABASE_URL_UNPOOLED / DATABASE_URL.');
    process.exit(1);
  }

  const sqlPath = path.resolve(process.cwd(), 'migrations', '001_create_student_feedback.sql');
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
      console.log('[MIGRATE] Applied migrations/001_create_student_feedback.sql inside transaction.');
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw err;
    } finally {
      client.release();
    }

    // Verify all existing tables are 100% untouched
    for (const table of EXISTING_TABLES) {
      const res = await pool.query<{ total: string }>(`SELECT COUNT(*) AS total FROM ${table}`);
      const afterCount = Number(res.rows[0]?.total ?? 0);
      if (afterCount !== beforeCounts[table]) {
        throw new Error(`Row count mismatch on ${table}: before=${beforeCounts[table]}, after=${afterCount}`);
      }
    }

    // Verify student_feedback columns, constraints, and indexes
    const [colsRes, idxRes, conRes, countRes] = await Promise.all([
      pool.query<{ column_name: string; data_type: string; is_nullable: string }>(
        `SELECT column_name, data_type, is_nullable
         FROM information_schema.columns
         WHERE table_schema = 'public' AND table_name = 'student_feedback'
         ORDER BY ordinal_position`,
      ),
      pool.query<{ indexname: string }>(
        `SELECT indexname FROM pg_indexes
         WHERE schemaname = 'public' AND tablename = 'student_feedback'
         ORDER BY indexname`,
      ),
      pool.query<{ conname: string; contype: string }>(
        `SELECT conname, contype FROM pg_constraint
         WHERE conrelid = 'public.student_feedback'::regclass
         ORDER BY conname`,
      ),
      pool.query<{ total: string }>('SELECT COUNT(*) AS total FROM student_feedback'),
    ]);

    console.log('[VERIFY] Existing 8 tables preserved with exact row counts:', beforeCounts);
    console.log(
      '[VERIFY] student_feedback columns:',
      colsRes.rows.map((c) => `${c.column_name}:${c.data_type}`).join(', '),
    );
    console.log(
      '[VERIFY] student_feedback indexes:',
      idxRes.rows.map((i) => i.indexname).join(', '),
    );
    console.log(
      '[VERIFY] student_feedback constraints:',
      conRes.rows.map((c) => `${c.conname}(${c.contype})`).join(', '),
    );
    console.log('[VERIFY] student_feedback current rows:', Number(countRes.rows[0]?.total ?? 0));
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('[MIGRATE FAILED]', err instanceof Error ? err.message : err);
  process.exit(1);
});
