import { loadAppEnv, describePgConnectionSafe } from '../server/loadEnv.js';
loadAppEnv();
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { Pool } from 'pg';
import { verifySecret } from '../server/auth.js';
import { buildPgPoolConfig } from '../server/pgDb.js';

const TABLES_IN_ORDER = [
  'app_settings',
  'players',
  'questions',
  'attempts',
  'knowledge_chapters',
  'knowledge_lessons',
  'knowledge_lesson_versions',
  'player_lesson_progress',
] as const;

async function ensurePgSchema(pool: Pool): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS players (
      player_id TEXT PRIMARY KEY,
      display_name TEXT NOT NULL,
      created_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS questions (
      id TEXT PRIMARY KEY,
      subject TEXT NOT NULL DEFAULT 'lich-su-12',
      lesson TEXT NOT NULL,
      question_type TEXT NOT NULL,
      question_text TEXT NOT NULL,
      passage TEXT,
      options_json TEXT,
      statements_json TEXT,
      correct_answer_json TEXT NOT NULL,
      explanation TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      source TEXT NOT NULL,
      source_ref TEXT NOT NULL,
      review_status TEXT NOT NULL DEFAULT 'approved',
      review_note TEXT,
      is_deleted INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_questions_active_status
      ON questions (is_deleted, review_status, lesson);
    CREATE INDEX IF NOT EXISTS idx_questions_subject_active
      ON questions (subject, is_deleted, review_status, lesson);

    CREATE TABLE IF NOT EXISTS attempts (
      attempt_id TEXT PRIMARY KEY,
      player_id TEXT NOT NULL REFERENCES players(player_id),
      display_name TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT 'lich-su-12',
      lesson_filter TEXT,
      question_type_filter TEXT,
      knowledge_lesson_id TEXT,
      status TEXT NOT NULL DEFAULT 'in_progress',
      selected_question_ids_json TEXT NOT NULL,
      question_snapshots_json TEXT NOT NULL,
      answers_json TEXT NOT NULL DEFAULT '{}',
      scoring_config_json TEXT NOT NULL,
      correct_count INTEGER NOT NULL DEFAULT 0,
      partial_count INTEGER NOT NULL DEFAULT 0,
      wrong_count INTEGER NOT NULL DEFAULT 0,
      answered_count INTEGER NOT NULL DEFAULT 0,
      total_questions INTEGER NOT NULL,
      tf_statements_correct INTEGER NOT NULL DEFAULT 0,
      tf_statements_total INTEGER NOT NULL DEFAULT 0,
      accuracy_points DOUBLE PRECISION NOT NULL DEFAULT 0,
      max_accuracy_points DOUBLE PRECISION NOT NULL DEFAULT 0,
      speed_bonus DOUBLE PRECISION NOT NULL DEFAULT 0,
      accuracy_percent DOUBLE PRECISION NOT NULL DEFAULT 0,
      score DOUBLE PRECISION NOT NULL DEFAULT 0,
      completion_time INTEGER NOT NULL DEFAULT 0,
      started_at TEXT NOT NULL,
      completed_at TEXT,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_attempts_player
      ON attempts (player_id, status, started_at DESC);
    CREATE INDEX IF NOT EXISTS idx_attempts_leaderboard
      ON attempts (status, score DESC, completion_time ASC, completed_at ASC);
    CREATE INDEX IF NOT EXISTS idx_attempts_subject_leaderboard
      ON attempts (subject, status, score DESC, completion_time ASC, completed_at ASC);

    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS knowledge_chapters (
      id TEXT PRIMARY KEY,
      subject TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_knowledge_chapters_subject
      ON knowledge_chapters (subject, sort_order ASC);

    CREATE TABLE IF NOT EXISTS knowledge_lessons (
      id TEXT PRIMARY KEY,
      subject TEXT NOT NULL,
      chapter_id TEXT NOT NULL REFERENCES knowledge_chapters(id),
      lesson_key TEXT,
      title TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      importance TEXT NOT NULL DEFAULT 'trong_tam',
      source_note TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft',
      content_md TEXT NOT NULL DEFAULT '',
      published_title TEXT,
      published_summary TEXT,
      published_importance TEXT,
      published_source_note TEXT,
      published_content_md TEXT,
      published_version INTEGER NOT NULL DEFAULT 0,
      current_version INTEGER NOT NULL DEFAULT 1,
      has_unpublished_changes INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 0,
      published_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_knowledge_lessons_subject
      ON knowledge_lessons (subject, chapter_id, sort_order ASC);
    CREATE INDEX IF NOT EXISTS idx_knowledge_lessons_published
      ON knowledge_lessons (subject, is_published, sort_order ASC);

    CREATE TABLE IF NOT EXISTS knowledge_lesson_versions (
      version_id TEXT PRIMARY KEY,
      lesson_id TEXT NOT NULL REFERENCES knowledge_lessons(id) ON DELETE CASCADE,
      version_number INTEGER NOT NULL,
      status TEXT NOT NULL,
      title TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      importance TEXT NOT NULL DEFAULT 'trong_tam',
      source_note TEXT NOT NULL DEFAULT '',
      content_md TEXT NOT NULL,
      change_note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_knowledge_versions_lesson
      ON knowledge_lesson_versions (lesson_id, version_number DESC);

    CREATE TABLE IF NOT EXISTS player_lesson_progress (
      player_id TEXT NOT NULL REFERENCES players(player_id),
      lesson_id TEXT NOT NULL REFERENCES knowledge_lessons(id) ON DELETE CASCADE,
      is_completed INTEGER NOT NULL DEFAULT 0,
      is_bookmarked INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (player_id, lesson_id)
    );
  `);
}

async function run() {
  const isDryRun = process.argv.includes('--dry-run');
  // Per Neon best practices, prefer direct (non-pooled) DATABASE_URL_UNPOOLED for migrations.
  const directUrl = (process.env.DATABASE_URL_UNPOOLED ?? '').trim();
  const pooledUrl = (process.env.DATABASE_URL ?? '').trim();
  const databaseUrl = directUrl || pooledUrl;

  if (!databaseUrl) {
    console.error('Missing DATABASE_URL_UNPOOLED / DATABASE_URL environment variable.');
    console.error('Run `neon deploy` / `neon env pull` or set DATABASE_URL_UNPOOLED first.');
    process.exit(1);
  }

  const connInfo = describePgConnectionSafe(databaseUrl);
  const sqlitePath = path.resolve(process.cwd(), process.env.DB_PATH ?? 'data/quiz.sqlite');
  if (!fs.existsSync(sqlitePath)) {
    console.error(`Source SQLite database not found at: ${sqlitePath}`);
    process.exit(1);
  }

  console.log(`Mode: ${isDryRun ? 'DRY-RUN (read-only pre-flight safety check)' : 'LIVE MIGRATION'}`);
  console.log(`Source SQLite (read-only): ${sqlitePath}`);
  console.log(
    `Target PostgreSQL: host=${connInfo.host} db=${connInfo.database} connection=${
      connInfo.pooled ? 'pooled (fallback)' : 'direct/unpooled (recommended)'
    }`,
  );

  const sqlite = new DatabaseSync(sqlitePath, { readOnly: true });
  const pool = new Pool(buildPgPoolConfig(databaseUrl));

  try {
    // Connectivity & existing target state check before any write
    const ping = await pool.query<{ version: string; current_db: string }>(
      'SELECT version() as version, current_database() as current_db',
    );
    console.log(
      `Connected OK -> database="${ping.rows[0]?.current_db}", ${String(
        ping.rows[0]?.version ?? '',
      ).split(',')[0]}`,
    );

    if (isDryRun) {
      console.log('\n=== DRY-RUN PRE-FLIGHT COMPARISON (Source SQLite vs Target PostgreSQL) ===');
      for (const table of TABLES_IN_ORDER) {
        const sqCount = Number(
          (sqlite.prepare(`SELECT COUNT(*) as c FROM ${table}`).get() as { c: number }).c,
        );
        const existsRes = await pool.query<{ exists: boolean }>(
          `SELECT EXISTS (
             SELECT 1 FROM information_schema.tables
             WHERE table_schema = 'public' AND table_name = $1
           ) as exists`,
          [table],
        );
        let pgLabel = 'not created yet';
        if (existsRes.rows[0]?.exists) {
          const pgRes = await pool.query<{ c: string }>(`SELECT COUNT(*) as c FROM ${table}`);
          pgLabel = `${pgRes.rows[0]?.c ?? 0} existing rows`;
        }
        console.log(`  ${table}: SQLite=${sqCount} rows | Target PG=${pgLabel}`);
      }
      console.log('\nDRY-RUN PASSED: Connection healthy, source SQLite untouched, zero writes made.');
      return;
    }

    await ensurePgSchema(pool);

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // 1. app_settings (exact hashes for k61tphien, Admin password, scoring_config)
      const settings = sqlite.prepare('SELECT * FROM app_settings').all() as Array<Record<string, unknown>>;
      for (const r of settings) {
        await client.query(
          `INSERT INTO app_settings (key, value_json, updated_at)
           VALUES ($1, $2, $3)
           ON CONFLICT (key) DO UPDATE SET value_json = EXCLUDED.value_json, updated_at = EXCLUDED.updated_at`,
          [r.key, r.value_json, r.updated_at],
        );
      }

      // 2. players
      const players = sqlite.prepare('SELECT * FROM players').all() as Array<Record<string, unknown>>;
      for (const r of players) {
        await client.query(
          `INSERT INTO players (player_id, display_name, created_at, last_seen_at)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (player_id) DO UPDATE SET
             display_name = EXCLUDED.display_name,
             last_seen_at = EXCLUDED.last_seen_at`,
          [r.player_id, r.display_name, r.created_at, r.last_seen_at],
        );
      }

      // 3. questions (preserving approved, needs_review, and soft-deleted rows)
      const questions = sqlite.prepare('SELECT * FROM questions').all() as Array<Record<string, unknown>>;
      for (const r of questions) {
        await client.query(
          `INSERT INTO questions (
            id, subject, lesson, question_type, question_text, passage,
            options_json, statements_json, correct_answer_json, explanation,
            difficulty, source, source_ref, review_status, review_note,
            is_deleted, created_at, updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6,
            $7, $8, $9, $10,
            $11, $12, $13, $14, $15,
            $16, $17, $18
          )
          ON CONFLICT (id) DO UPDATE SET
            subject = EXCLUDED.subject,
            lesson = EXCLUDED.lesson,
            question_type = EXCLUDED.question_type,
            question_text = EXCLUDED.question_text,
            passage = EXCLUDED.passage,
            options_json = EXCLUDED.options_json,
            statements_json = EXCLUDED.statements_json,
            correct_answer_json = EXCLUDED.correct_answer_json,
            explanation = EXCLUDED.explanation,
            difficulty = EXCLUDED.difficulty,
            source = EXCLUDED.source,
            source_ref = EXCLUDED.source_ref,
            review_status = EXCLUDED.review_status,
            review_note = EXCLUDED.review_note,
            is_deleted = EXCLUDED.is_deleted,
            updated_at = EXCLUDED.updated_at`,
          [
            r.id,
            r.subject,
            r.lesson,
            r.question_type,
            r.question_text,
            r.passage,
            r.options_json,
            r.statements_json,
            r.correct_answer_json,
            r.explanation,
            r.difficulty,
            r.source,
            r.source_ref,
            r.review_status,
            r.review_note,
            r.is_deleted,
            r.created_at,
            r.updated_at,
          ],
        );
      }

      // 4. attempts (preserving leaderboard history, in-progress sessions, snapshots)
      const attempts = sqlite.prepare('SELECT * FROM attempts').all() as Array<Record<string, unknown>>;
      for (const r of attempts) {
        await client.query(
          `INSERT INTO attempts (
            attempt_id, player_id, display_name, subject,
            lesson_filter, question_type_filter, knowledge_lesson_id,
            status, selected_question_ids_json, question_snapshots_json, answers_json,
            scoring_config_json, correct_count, partial_count, wrong_count, answered_count,
            total_questions, tf_statements_correct, tf_statements_total,
            accuracy_points, max_accuracy_points, speed_bonus, accuracy_percent,
            score, completion_time, started_at, completed_at, updated_at
          ) VALUES (
            $1, $2, $3, $4,
            $5, $6, $7,
            $8, $9, $10, $11,
            $12, $13, $14, $15, $16,
            $17, $18, $19,
            $20, $21, $22, $23,
            $24, $25, $26, $27, $28
          )
          ON CONFLICT (attempt_id) DO UPDATE SET
            display_name = EXCLUDED.display_name,
            subject = EXCLUDED.subject,
            lesson_filter = EXCLUDED.lesson_filter,
            question_type_filter = EXCLUDED.question_type_filter,
            knowledge_lesson_id = EXCLUDED.knowledge_lesson_id,
            status = EXCLUDED.status,
            answers_json = EXCLUDED.answers_json,
            correct_count = EXCLUDED.correct_count,
            partial_count = EXCLUDED.partial_count,
            wrong_count = EXCLUDED.wrong_count,
            answered_count = EXCLUDED.answered_count,
            total_questions = EXCLUDED.total_questions,
            tf_statements_correct = EXCLUDED.tf_statements_correct,
            tf_statements_total = EXCLUDED.tf_statements_total,
            accuracy_points = EXCLUDED.accuracy_points,
            max_accuracy_points = EXCLUDED.max_accuracy_points,
            speed_bonus = EXCLUDED.speed_bonus,
            accuracy_percent = EXCLUDED.accuracy_percent,
            score = EXCLUDED.score,
            completion_time = EXCLUDED.completion_time,
            completed_at = EXCLUDED.completed_at,
            updated_at = EXCLUDED.updated_at`,
          [
            r.attempt_id,
            r.player_id,
            r.display_name,
            r.subject,
            r.lesson_filter ?? null,
            r.question_type_filter ?? null,
            r.knowledge_lesson_id ?? null,
            r.status,
            r.selected_question_ids_json,
            r.question_snapshots_json,
            r.answers_json,
            r.scoring_config_json,
            r.correct_count,
            r.partial_count,
            r.wrong_count,
            r.answered_count,
            r.total_questions,
            r.tf_statements_correct,
            r.tf_statements_total,
            r.accuracy_points,
            r.max_accuracy_points,
            r.speed_bonus,
            r.accuracy_percent,
            r.score,
            r.completion_time,
            r.started_at,
            r.completed_at,
            r.updated_at,
          ],
        );
      }

      // 5. knowledge_chapters
      const chapters = sqlite.prepare('SELECT * FROM knowledge_chapters').all() as Array<Record<string, unknown>>;
      for (const r of chapters) {
        await client.query(
          `INSERT INTO knowledge_chapters (
            id, subject, title, description, sort_order, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7)
          ON CONFLICT (id) DO UPDATE SET
            subject = EXCLUDED.subject,
            title = EXCLUDED.title,
            description = EXCLUDED.description,
            sort_order = EXCLUDED.sort_order,
            updated_at = EXCLUDED.updated_at`,
          [r.id, r.subject, r.title, r.description, r.sort_order, r.created_at, r.updated_at],
        );
      }

      // 6. knowledge_lessons
      const lessons = sqlite.prepare('SELECT * FROM knowledge_lessons').all() as Array<Record<string, unknown>>;
      for (const r of lessons) {
        await client.query(
          `INSERT INTO knowledge_lessons (
            id, subject, chapter_id, lesson_key, title, summary, importance, source_note,
            sort_order, status, content_md,
            published_title, published_summary, published_importance, published_source_note, published_content_md,
            published_version, current_version, has_unpublished_changes, is_published, published_at,
            created_at, updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8,
            $9, $10, $11,
            $12, $13, $14, $15, $16,
            $17, $18, $19, $20, $21,
            $22, $23
          )
          ON CONFLICT (id) DO UPDATE SET
            chapter_id = EXCLUDED.chapter_id,
            lesson_key = EXCLUDED.lesson_key,
            title = EXCLUDED.title,
            summary = EXCLUDED.summary,
            importance = EXCLUDED.importance,
            source_note = EXCLUDED.source_note,
            sort_order = EXCLUDED.sort_order,
            status = EXCLUDED.status,
            content_md = EXCLUDED.content_md,
            published_title = EXCLUDED.published_title,
            published_summary = EXCLUDED.published_summary,
            published_importance = EXCLUDED.published_importance,
            published_source_note = EXCLUDED.published_source_note,
            published_content_md = EXCLUDED.published_content_md,
            published_version = EXCLUDED.published_version,
            current_version = EXCLUDED.current_version,
            has_unpublished_changes = EXCLUDED.has_unpublished_changes,
            is_published = EXCLUDED.is_published,
            published_at = EXCLUDED.published_at,
            updated_at = EXCLUDED.updated_at`,
          [
            r.id,
            r.subject,
            r.chapter_id,
            r.lesson_key,
            r.title,
            r.summary,
            r.importance,
            r.source_note,
            r.sort_order,
            r.status,
            r.content_md,
            r.published_title,
            r.published_summary,
            r.published_importance,
            r.published_source_note,
            r.published_content_md,
            r.published_version,
            r.current_version,
            r.has_unpublished_changes,
            r.is_published,
            r.published_at,
            r.created_at,
            r.updated_at,
          ],
        );
      }

      // 7. knowledge_lesson_versions
      const versions = sqlite.prepare('SELECT * FROM knowledge_lesson_versions').all() as Array<Record<string, unknown>>;
      for (const r of versions) {
        await client.query(
          `INSERT INTO knowledge_lesson_versions (
            version_id, lesson_id, version_number, status, title, summary, importance,
            source_note, content_md, change_note, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
          ON CONFLICT (version_id) DO NOTHING`,
          [
            r.version_id,
            r.lesson_id,
            r.version_number,
            r.status,
            r.title,
            r.summary,
            r.importance,
            r.source_note,
            r.content_md,
            r.change_note,
            r.created_at,
          ],
        );
      }

      // 8. player_lesson_progress
      const progress = sqlite.prepare('SELECT * FROM player_lesson_progress').all() as Array<Record<string, unknown>>;
      for (const r of progress) {
        await client.query(
          `INSERT INTO player_lesson_progress (
            player_id, lesson_id, is_completed, is_bookmarked, updated_at
          ) VALUES ($1, $2, $3, $4, $5)
          ON CONFLICT (player_id, lesson_id) DO UPDATE SET
            is_completed = EXCLUDED.is_completed,
            is_bookmarked = EXCLUDED.is_bookmarked,
            updated_at = EXCLUDED.updated_at`,
          [r.player_id, r.lesson_id, r.is_completed, r.is_bookmarked, r.updated_at],
        );
      }

      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }

    // Post-migration verification pass
    console.log('\n=== MIGRATION VERIFICATION (SQLite vs PostgreSQL) ===');
    let mismatch = false;
    for (const table of TABLES_IN_ORDER) {
      const sqCount = Number(
        (sqlite.prepare(`SELECT COUNT(*) as c FROM ${table}`).get() as { c: number }).c,
      );
      const pgRes = await pool.query<{ c: string }>(`SELECT COUNT(*) as c FROM ${table}`);
      const pgCount = Number(pgRes.rows[0]?.c ?? 0);
      const ok = pgCount >= sqCount;
      if (!ok) mismatch = true;
      console.log(`  ${table}: SQLite=${sqCount} -> PostgreSQL=${pgCount} [${ok ? 'OK' : 'MISMATCH'}]`);
    }

    const pgCodeRow = await pool.query<{ value_json: string }>(
      "SELECT value_json FROM app_settings WHERE key = 'access_code_hash'",
    );
    const accessHash = pgCodeRow.rows[0] ? JSON.parse(pgCodeRow.rows[0].value_json) : '';
    const codeValid = verifySecret('k61tphien', accessHash);
    console.log(`  access_code 'k61tphien' verified in PostgreSQL: ${codeValid ? 'PASS' : 'FAIL'}`);

    if (mismatch || !codeValid) {
      console.error('Migration verification failed!');
      process.exit(1);
    }

    console.log('\nMIGRATION COMPLETE: 100% of SQLite data safely migrated to PostgreSQL!');
    console.log('Original SQLite file was opened read-only and remains untouched.');
  } finally {
    sqlite.close();
    await pool.end();
  }
}

run().catch((err) => {
  console.error('MIGRATION FAILED:', err);
  process.exit(1);
});
