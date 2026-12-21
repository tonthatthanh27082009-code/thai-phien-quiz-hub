import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { questionPayloadSchema } from '../server/validation.js';
import { CHEMISTRY_MCQ_1_2 } from './seed-parts/chemistry-mcq-1-2.js';
import { CHEMISTRY_MCQ_3_4 } from './seed-parts/chemistry-mcq-3-4.js';
import { CHEMISTRY_TF_AND_SHORT } from './seed-parts/chemistry-tf-short.js';

function assertAllKatexValid(text: string, contextLabel: string) {
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const expr = match[1] ?? match[2];
    const displayMode = Boolean(match[1]);
    try {
      katex.renderToString(expr, { displayMode, throwOnError: true, strict: false });
    } catch (err) {
      throw new Error(
        `KaTeX error in ${contextLabel}: "${expr}" -> ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }
}

function main() {
  const all = [...CHEMISTRY_MCQ_1_2, ...CHEMISTRY_MCQ_3_4, ...CHEMISTRY_TF_AND_SHORT];

  // Independent stoichiometric math checks
  assert.equal(544000 / 68, 8000, 'Polyisoprene degree of polymerization');
  assert.equal(34560 / 288, 120, 'Cellulose triacetate degree of polymerization');
  assert.ok(Math.abs(0.34 - -0.76 - 1.1) < 1e-9, 'Pin Zn-Cu E0');
  assert.ok(Math.abs((12.48 / 130 / (10.56 / 88)) * 100 - 80) < 1e-9, 'Isoamyl acetate yield');
  assert.equal(Number((0.799 - -0.763).toFixed(2)), 1.56, 'Pin Zn-Ag E0');
  assert.equal(
    Math.round((((1000 * 0.68) / 162) * 2 * 46 * 0.8) / 0.8 / 0.05),
    7723,
    'E5 ethanol volume',
  );
  assert.equal(Number((((100 * 0.806) / 806) * 3 * 0.9 * 278).toFixed(1)), 75.1, 'Tripalmitin soap');
  assert.equal(
    Number((((2.68 * 7200) / 96500 / 4) * 24.79).toFixed(2)),
    1.24,
    'CuSO4 electrolysis O2 volume',
  );
  assert.equal(Number((1 * 0.85 * 169).toFixed(2)), 143.65, 'MSG 85% yield');

  const seenIds = new Set<string>();
  let mcq = 0;
  let tf = 0;
  let shortCalc = 0;
  let shortSelect = 0;

  for (const q of all) {
    assert.ok(!seenIds.has(q.id), `Duplicate ID: ${q.id}`);
    seenIds.add(q.id);

    const parsed = questionPayloadSchema.safeParse(q);
    if (!parsed.success) {
      throw new Error(`Validation failed for ${q.id}: ${JSON.stringify(parsed.error.issues)}`);
    }

    assertAllKatexValid(q.questionText, `${q.id}.questionText`);
    assertAllKatexValid(q.explanation, `${q.id}.explanation`);
    if (q.options) {
      for (const [k, v] of Object.entries(q.options)) {
        assertAllKatexValid(v, `${q.id}.options.${k}`);
      }
    }
    if (q.statements) {
      for (const [k, v] of Object.entries(q.statements)) {
        assertAllKatexValid(v, `${q.id}.statements.${k}`);
      }
    }
    if (q.shortAnswerConfig?.mode === 'select_count') {
      for (const item of q.shortAnswerConfig.items) {
        assertAllKatexValid(item.label, `${q.id}.item.${item.id}.label`);
        assertAllKatexValid(item.explanation, `${q.id}.item.${item.id}.explanation`);
      }
    }
    if (q.media) {
      for (const m of q.media) {
        if (m.url.startsWith('/images/')) {
          const full = path.resolve(process.cwd(), 'public', m.url.slice(1));
          assert.ok(fs.existsSync(full), `Missing SVG asset for ${q.id}: ${full}`);
        }
        if (m.caption) assertAllKatexValid(m.caption, `${q.id}.media.caption`);
      }
    }

    if (q.questionType === 'mcq') mcq += 1;
    else if (q.questionType === 'true_false') tf += 1;
    else if (q.shortAnswerConfig?.mode === 'calculation') shortCalc += 1;
    else if (q.shortAnswerConfig?.mode === 'select_count') shortSelect += 1;
  }

  assert.equal(mcq, 48);
  assert.equal(tf, 8);
  assert.equal(shortCalc, 7);
  assert.equal(shortSelect, 8);
  assert.equal(all.length, 71);

  const outPath = path.resolve(process.cwd(), 'data', 'seed-chemistry-questions.json');
  fs.writeFileSync(outPath, `${JSON.stringify(all, null, 2)}\n`, 'utf8');
  console.log('CHEMISTRY BANK VERIFIED & WRITTEN:', {
    total: all.length,
    mcq,
    trueFalse: tf,
    shortAnswerCalculation: shortCalc,
    shortAnswerSelectCount: shortSelect,
    outPath,
  });
}

main();
