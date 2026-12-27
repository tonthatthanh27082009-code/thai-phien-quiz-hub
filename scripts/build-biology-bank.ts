/**
 * Build & cross-validate the Biology 12 seed question bank (232 quiz questions)
 * from the 4 modular part files and write `data/seed-biology-questions.json`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { BIOLOGY_B1_B4_QUESTIONS, type BiologySeedQuestionInput } from './seed-parts/biology-b1-b4.js';
import { BIOLOGY_B5_B8_QUESTIONS } from './seed-parts/biology-b5-b8.js';
import { BIOLOGY_B9_B12_QUESTIONS } from './seed-parts/biology-b9-b12.js';
import { BIOLOGY_B13_B16_QUESTIONS } from './seed-parts/biology-b13-b16.js';

const REPO_ROOT = process.cwd();
const OUTPUT_PATH = path.join(REPO_ROOT, 'data', 'seed-biology-questions.json');
const PUBLIC_DIR = path.join(REPO_ROOT, 'public');

const ALL_INPUTS: BiologySeedQuestionInput[] = [
  ...BIOLOGY_B1_B4_QUESTIONS,
  ...BIOLOGY_B5_B8_QUESTIONS,
  ...BIOLOGY_B9_B12_QUESTIONS,
  ...BIOLOGY_B13_B16_QUESTIONS,
];

const EXPECTED_LESSON_COUNTS: Record<string, { mcq: number; true_false: number; short_answer: number }> = {
  'sinh-bai-1': { mcq: 10, true_false: 4, short_answer: 5 },
  'sinh-bai-2': { mcq: 15, true_false: 5, short_answer: 5 },
  'sinh-bai-3': { mcq: 10, true_false: 2, short_answer: 2 },
  'sinh-bai-4': { mcq: 10, true_false: 2, short_answer: 3 },
  'sinh-bai-5': { mcq: 10, true_false: 2, short_answer: 3 },
  'sinh-bai-6': { mcq: 5, true_false: 0, short_answer: 0 },
  'sinh-bai-7': { mcq: 9, true_false: 2, short_answer: 2 },
  'sinh-bai-8': { mcq: 10, true_false: 3, short_answer: 2 },
  'sinh-bai-9': { mcq: 10, true_false: 2, short_answer: 3 },
  'sinh-bai-10': { mcq: 10, true_false: 3, short_answer: 3 },
  'sinh-bai-11': { mcq: 10, true_false: 3, short_answer: 3 },
  'sinh-bai-12': { mcq: 15, true_false: 4, short_answer: 4 },
  'sinh-bai-13': { mcq: 10, true_false: 2, short_answer: 1 },
  'sinh-bai-14': { mcq: 2, true_false: 0, short_answer: 0 },
  'sinh-bai-15': { mcq: 8, true_false: 3, short_answer: 1 },
  'sinh-bai-16': { mcq: 8, true_false: 3, short_answer: 3 },
};

function main() {
  const seenIds = new Set<string>();
  const actualCounts: Record<string, { mcq: number; true_false: number; short_answer: number }> = {};
  const errors: string[] = [];

  for (const q of ALL_INPUTS) {
    if (seenIds.has(q.id)) {
      errors.push(`Duplicate question id: ${q.id}`);
    }
    seenIds.add(q.id);

    if (!actualCounts[q.lesson]) {
      actualCounts[q.lesson] = { mcq: 0, true_false: 0, short_answer: 0 };
    }
    actualCounts[q.lesson][q.questionType] += 1;

    if (!q.questionText || q.questionText.trim().length < 5) {
      errors.push(`${q.id}: empty or too short questionText`);
    }
    if (!q.explanation || q.explanation.trim().length < 20) {
      errors.push(`${q.id}: explanation too short`);
    }

    if (q.questionType === 'mcq') {
      if (!q.options || !q.options.A || !q.options.B || !q.options.C || !q.options.D) {
        errors.push(`${q.id}: MCQ missing one of options A/B/C/D`);
      }
      if (!['A', 'B', 'C', 'D'].includes(String(q.correctAnswer))) {
        errors.push(`${q.id}: invalid MCQ correctAnswer=${String(q.correctAnswer)}`);
      }
    } else if (q.questionType === 'true_false') {
      if (!q.statements || !q.statements.a || !q.statements.b || !q.statements.c || !q.statements.d) {
        errors.push(`${q.id}: true_false missing statements a/b/c/d`);
      }
      const ans = q.correctAnswer as Record<string, unknown>;
      for (const k of ['a', 'b', 'c', 'd']) {
        if (typeof ans?.[k] !== 'boolean') {
          errors.push(`${q.id}: true_false correctAnswer.${k} is not boolean`);
        }
      }
    } else if (q.questionType === 'short_answer') {
      if (!q.shortAnswerConfig) {
        errors.push(`${q.id}: short_answer missing shortAnswerConfig`);
      }
      if (typeof q.correctAnswer !== 'string' && !Array.isArray(q.correctAnswer)) {
        errors.push(`${q.id}: short_answer invalid correctAnswer`);
      }
    }

    if (q.media && q.media.length > 0) {
      for (const item of q.media) {
        if (!item.url.startsWith('/images/biology/')) {
          errors.push(`${q.id}: unexpected media url ${item.url}`);
        } else {
          const diskPath = path.join(PUBLIC_DIR, item.url.replace(/^\//, ''));
          if (!fs.existsSync(diskPath)) {
            errors.push(`${q.id}: missing media file on disk: ${diskPath}`);
          }
        }
      }
    }
  }

  // Verify exact counts per lesson
  for (const [lesson, expected] of Object.entries(EXPECTED_LESSON_COUNTS)) {
    const actual = actualCounts[lesson] ?? { mcq: 0, true_false: 0, short_answer: 0 };
    if (
      actual.mcq !== expected.mcq ||
      actual.true_false !== expected.true_false ||
      actual.short_answer !== expected.short_answer
    ) {
      errors.push(
        `Lesson ${lesson} count mismatch: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
      );
    }
  }

  if (errors.length > 0) {
    console.error('Biology bank validation FAILED:');
    for (const e of errors) console.error(' -', e);
    process.exit(1);
  }

  const now = '2026-12-27T00:00:00.000Z';
  const serialized = ALL_INPUTS.map((q) => ({
    id: q.id,
    subject: 'sinh-hoc-12',
    lesson: q.lesson,
    questionType: q.questionType,
    questionText: q.questionText,
    passage: q.passage ?? null,
    options: q.options ?? null,
    statements: q.statements ?? null,
    shortAnswerConfig: q.shortAnswerConfig ?? null,
    media: q.media ?? null,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    difficulty: q.difficulty,
    source: 'de_cuong' as const,
    sourceRef: q.sourceRef,
    reviewStatus: q.reviewStatus ?? 'approved',
    reviewNote: q.reviewNote ?? null,
    createdAt: now,
    updatedAt: now,
  }));

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(serialized, null, 2) + '\n', 'utf-8');

  const approvedCount = serialized.filter((q) => q.reviewStatus === 'approved').length;
  const needsReviewCount = serialized.filter((q) => q.reviewStatus === 'needs_review').length;
  const withMediaCount = serialized.filter((q) => Array.isArray(q.media) && q.media.length > 0).length;
  const byType = {
    mcq: serialized.filter((q) => q.questionType === 'mcq').length,
    true_false: serialized.filter((q) => q.questionType === 'true_false').length,
    short_answer: serialized.filter((q) => q.questionType === 'short_answer').length,
  };

  console.log(`Successfully built ${serialized.length} Biology 12 quiz questions -> ${OUTPUT_PATH}`);
  console.log(`By type: MCQ=${byType.mcq}, True/False=${byType.true_false}, ShortAnswer=${byType.short_answer}`);
  console.log(`By status: approved=${approvedCount}, needs_review=${needsReviewCount}`);
  console.log(`Questions with attached figures: ${withMediaCount}`);
}

main();
