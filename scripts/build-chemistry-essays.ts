import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { essayPayloadSchema } from '../server/validation.js';
import { sanitizeAndGradeEssayStep } from '../server/scoring.js';
import { CHEMISTRY_ESSAYS_1_2 } from './seed-parts/chemistry-essays-1-2.js';
import { CHEMISTRY_ESSAYS_3_4 } from './seed-parts/chemistry-essays-3-4.js';
import type { AdminChemistryEssay, EssayStep } from '../shared/types.js';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_PATH = path.join(ROOT, 'data', 'seed-chemistry-essays.json');
const NOW = '2026-12-21T00:00:00.000Z';

function verifyLatexInText(text: string, label: string): string[] {
  const errors: string[] = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === '$') {
      const isDisplay = text[i + 1] === '$';
      const delim = isDisplay ? '$$' : '$';
      const start = i + delim.length;
      const end = text.indexOf(delim, start);
      if (end === -1) {
        errors.push(`${label}: Unclosed ${delim} starting at index ${i}`);
        break;
      }
      const expr = text.slice(start, end);
      try {
        katex.renderToString(expr, { displayMode: isDisplay, throwOnError: true, strict: false });
      } catch (err) {
        errors.push(
          `${label}: KaTeX error in "${expr}": ${err instanceof Error ? err.message : String(err)}`,
        );
      }
      i = end + delim.length;
    } else {
      i += 1;
    }
  }
  return errors;
}

function assertApprox(actual: number, expected: number, eps: number, label: string): void {
  if (Math.abs(actual - expected) > eps) {
    throw new Error(`Math verification failed [${label}]: got ${actual}, expected ${expected}`);
  }
}

function verifyIndependentEssayMath(): void {
  // D1-1B: 3.1 kg aniline, H1=65%, H2=50%
  assertApprox(65 * 0.5, 32.5, 1e-6, 'D1-1B H');
  assertApprox((3.1 / 93) * 78, 2.6, 1e-6, 'D1-1B m_LT');
  assertApprox(2.6 / 0.325, 8.0, 1e-6, 'D1-1B m_TT');
  // D1-2B: vulcanized rubber 3.14% S
  assertApprox(5 * 12 + 8, 68, 1e-6, 'D1-2B M_isoprene');
  assertApprox(Math.round((64 / 0.0314 - 62) / 68), 29, 1e-6, 'D1-2B k');
  // D1-3B: AgNO3 0.1M + Cu(NO3)2 0.2M, 200 mL, 5A, 19m18s
  const t1 = 19 * 60 + 18;
  const ne1 = (5 * t1) / 96500;
  assertApprox(ne1, 0.06, 1e-6, 'D1-3B ne');
  assertApprox((ne1 - 0.02) / 2, 0.02, 1e-6, 'D1-3B nCu');
  assertApprox(0.02 * 108 + 0.02 * 64, 3.44, 1e-6, 'D1-3B m');
  // D2-1A: 25g 12.4%, 100 mL HCl 1M
  assertApprox(25 * 0.124, 3.1, 1e-6, 'D2-1A mX');
  assertApprox(3.1 / 0.1, 31, 1e-6, 'D2-1A MX');
  // D2-2B: nylon-6,6 & capron
  assertApprox(27346 / 226, 121, 1e-6, 'D2-2B nylon-6,6');
  assertApprox(17176 / 113, 152, 1e-6, 'D2-2B capron');
  // D2-3B: NaCl electrolysis 10A, 2h
  const ne2 = (10 * 2 * 3600) / 96500;
  assertApprox(ne2, 0.7461139896, 1e-5, 'D2-3B ne');
  assertApprox((ne2 / 2) * 73, 27.23316, 1e-3, 'D2-3B dm');
  // D3-2AB: PET 960 kg, H=80%
  assertApprox(10 * 12 + 8 + 4 * 16, 192, 1e-6, 'D3-2AB M_PET');
  assertApprox(960 / 192, 5, 1e-6, 'D3-2AB n_PET');
  assertApprox(5 / 0.8, 6.25, 1e-6, 'D3-2AB n_acid');
  assertApprox(6.25 * 166, 1037.5, 1e-6, 'D3-2AB m_acid');
  // D3-3A: Mg-Cu
  assertApprox(0.34 - -2.356, 2.696, 1e-6, 'D3-3A E_pin');
  // D3-3B: Cu refining 500A, 48h, H=95%
  const ne3 = (500 * 48 * 3600 * 0.95) / 96500;
  assertApprox(ne3, 850.5699, 1e-3, 'D3-3B ne');
  assertApprox((ne3 / 2) * 64 / 1000, 27.2182, 1e-3, 'D3-3B m_kg');
  // D4-1B: 19.4g amines + HCl -> 34g
  assertApprox(34 - 19.4, 14.6, 1e-6, 'D4-1B mHCl');
  assertApprox(14.6 / 36.5, 0.4, 1e-6, 'D4-1B n');
  assertApprox(19.4 / 0.4, 48.5, 1e-6, 'D4-1B Mbar');
  // D4-2A: 56500 / 500 = 113, (113-43)/14 = 5
  assertApprox(56500 / 500, 113, 1e-6, 'D4-2A M');
  assertApprox((113 - 43) / 14, 5, 1e-6, 'D4-2A x');
  // D4-3A: 2L NaCl 0.5M, 0.2A, 1930s
  const ne4 = (0.2 * 1930) / 96500;
  assertApprox(ne4, 0.004, 1e-6, 'D4-3A ne');
  assertApprox(ne4 / 2, 0.002, 1e-6, 'D4-3A [OH-]');
  assertApprox(14 + Math.log10(0.002), 11.30103, 1e-4, 'D4-3A pH');
  // D4-3B: Mg-Hg = 3.21V
  assertApprox(0.854 - -2.356, 3.21, 1e-6, 'D4-3B E_pin');
}

function testStepSelfGrading(essayId: string, step: EssayStep): string[] {
  const errors: string[] = [];
  if (step.type === 'number') {
    const commaStr = String(step.expectedNumber).replace('.', ',');
    const res = sanitizeAndGradeEssayStep(step, { value: commaStr });
    if (!res || !res.isCorrect) {
      errors.push(`${essayId}/${step.id}: expected number "${commaStr}" did not grade as correct!`);
    }
  } else if (step.type === 'coefficients') {
    if (step.equationSegments.length !== step.expectedCoefficients.length + 1) {
      errors.push(
        `${essayId}/${step.id}: equationSegments.length (${step.equationSegments.length}) must equal expectedCoefficients.length + 1 (${step.expectedCoefficients.length + 1})`,
      );
    }
    const res1 = sanitizeAndGradeEssayStep(step, {
      values: step.expectedCoefficients.map(String),
    });
    const res2 = sanitizeAndGradeEssayStep(step, {
      values: step.expectedCoefficients.map((n) => String(n * 2)),
    });
    if (!res1?.isCorrect || !res2?.isCorrect) {
      errors.push(`${essayId}/${step.id}: expected coefficients (or 2x multiple) failed grading!`);
    }
  } else if (step.type === 'text') {
    for (const acc of step.acceptableAnswers) {
      const res = sanitizeAndGradeEssayStep(step, { value: acc });
      if (!res?.isCorrect) {
        errors.push(`${essayId}/${step.id}: acceptable answer "${acc}" failed grading!`);
      }
    }
  } else if (step.type === 'multi_select') {
    const correctIds = step.options.filter((o) => o.isCorrect).map((o) => o.id);
    const res = sanitizeAndGradeEssayStep(step, { selectedIds: correctIds });
    if (!res?.isCorrect) {
      errors.push(`${essayId}/${step.id}: expected multi_select ids failed grading!`);
    }
  }
  return errors;
}

function main(): void {
  verifyIndependentEssayMath();

  const rawAll = [...CHEMISTRY_ESSAYS_1_2, ...CHEMISTRY_ESSAYS_3_4];
  const seenIds = new Set<string>();
  const errors: string[] = [];
  const essays: AdminChemistryEssay[] = [];

  for (const raw of rawAll) {
    if (seenIds.has(raw.id)) {
      errors.push(`Duplicate essay ID: ${raw.id}`);
    }
    seenIds.add(raw.id);

    const parsed = essayPayloadSchema.safeParse(raw);
    if (!parsed.success) {
      errors.push(
        `${raw.id}: schema validation failed: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`,
      );
      continue;
    }

    for (const m of raw.media ?? []) {
      if (m.url.startsWith('/images/')) {
        const diskPath = path.join(PUBLIC_DIR, m.url.replace(/^\/+/, ''));
        if (!fs.existsSync(diskPath)) {
          errors.push(`${raw.id}: Missing media file ${diskPath}`);
        }
      }
    }

    errors.push(...verifyLatexInText(raw.title, `${raw.id}.title`));
    errors.push(...verifyLatexInText(raw.problemMd, `${raw.id}.problemMd`));
    errors.push(...verifyLatexInText(raw.fullSolutionMd, `${raw.id}.fullSolutionMd`));

    const stepIds = new Set<string>();
    for (const step of raw.steps) {
      if (stepIds.has(step.id)) errors.push(`${raw.id}: Duplicate step ID ${step.id}`);
      stepIds.add(step.id);

      errors.push(...verifyLatexInText(step.title, `${raw.id}.${step.id}.title`));
      errors.push(...verifyLatexInText(step.promptMd, `${raw.id}.${step.id}.promptMd`));
      errors.push(...verifyLatexInText(step.formulaHint, `${raw.id}.${step.id}.formulaHint`));
      errors.push(...verifyLatexInText(step.displayAnswer, `${raw.id}.${step.id}.displayAnswer`));
      errors.push(...verifyLatexInText(step.explanationMd, `${raw.id}.${step.id}.explanationMd`));

      if (step.type === 'coefficients') {
        step.equationSegments.forEach((seg, idx) => {
          errors.push(...verifyLatexInText(seg, `${raw.id}.${step.id}.seg[${idx}]`));
        });
      }
      if (step.type === 'multi_select') {
        for (const opt of step.options) {
          errors.push(...verifyLatexInText(opt.label, `${raw.id}.${step.id}.opt.${opt.id}.label`));
          errors.push(
            ...verifyLatexInText(opt.explanation, `${raw.id}.${step.id}.opt.${opt.id}.exp`),
          );
        }
      }

      errors.push(...testStepSelfGrading(raw.id, step));
    }

    essays.push({
      ...raw,
      createdAt: NOW,
      updatedAt: NOW,
    });
  }

  if (errors.length > 0) {
    console.error('CHEMISTRY ESSAYS VALIDATION FAILED:\n' + errors.join('\n'));
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(essays, null, 2), 'utf8');

  const totalSteps = essays.reduce((s, e) => s + e.steps.length, 0);
  const stepTypes = { number: 0, coefficients: 0, text: 0, multi_select: 0 };
  for (const e of essays) {
    for (const st of e.steps) stepTypes[st.type] += 1;
  }

  console.log('CHEMISTRY ESSAYS VERIFIED & WRITTEN:', {
    totalEssays: essays.length,
    totalSteps,
    stepTypes,
    outPath: OUT_PATH,
  });
}

main();
