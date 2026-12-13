import fs from 'node:fs';
import path from 'node:path';
import { SUPPORT_QUESTIONS } from './seed-parts/part1-support.js';
import { BAI6_BAI7_QUESTIONS } from './seed-parts/part2-bai6-7.js';
import { BAI8_BAI9_QUESTIONS } from './seed-parts/part3-bai8-9.js';
import { NEEDS_REVIEW_QUESTIONS } from './seed-parts/part4-needs-review.js';
import { BAI10_QUESTIONS } from './seed-parts/part5-bai10.js';

const outPath = path.resolve(process.cwd(), 'data', 'seed-questions.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const allQuestions = [
  ...SUPPORT_QUESTIONS,
  ...BAI6_BAI7_QUESTIONS,
  ...BAI8_BAI9_QUESTIONS,
  ...BAI10_QUESTIONS,
  ...NEEDS_REVIEW_QUESTIONS,
];

fs.writeFileSync(outPath, `${JSON.stringify(allQuestions, null, 2)}\n`, 'utf8');
console.log(
  `Wrote ${allQuestions.length} questions (${allQuestions.filter((q) => q.reviewStatus === 'approved').length} approved, ${allQuestions.filter((q) => q.reviewStatus === 'needs_review').length} needs_review) to ${outPath}`,
);
