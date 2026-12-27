import type {
  AnswersMap,
  EssayStep,
  EssayStepAnswer,
  EssayStepCheckResult,
  GradedQuestionItem,
  LiveAttemptStats,
  McqOptionKey,
  PartialTfAnswer,
  Question,
  ScoringConfig,
  ShortAnswerUserAnswer,
  StatementKey,
  TfAnswer,
  UserAnswer,
} from '../shared/types.js';

const STATEMENT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];
const MCQ_KEYS: McqOptionKey[] = ['A', 'B', 'C', 'D'];
const GRADUATED_FACTORS = [0, 0.1, 0.25, 0.5, 1.0] as const;

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
};

/**
 * Parses a numeric answer entered by a student, accepting Vietnamese comma decimals (1,56),
 * dot decimals (1.56), spaces (8 000), and optional trailing unit text (e.g. "1,10 V", "80%").
 */
export function parseFlexibleNumber(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/−/g, '-');
  if (!cleaned) return null;
  const match = cleaned.match(/^([+-]?\d+(?:\.\d+)?)(?:[\p{L}%°µμ/·()]*)$/u);
  if (!match) return null;
  const num = Number.parseFloat(match[1]);
  return Number.isFinite(num) ? num : null;
}

/**
 * Normalizes a chemical/text answer so equivalent notations (subscripts/superscripts,
 * arrows, dashes, spacing, optional case) match cleanly without punishing formatting style.
 */
export function normalizeChemicalText(raw: string, caseSensitive = false): string {
  let out = raw.normalize('NFC').trim();
  out = out.replace(/[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch);
  out = out.replace(/[_^{}$]/g, '');
  out = out.replace(/[–—−]/g, '-');
  out = out.replace(/=>|⟶|→/g, '->');
  out = out.replace(/\s*,\s*/g, ', ');
  out = out.replace(/\s*\+\s*/g, ' + ');
  out = out.replace(/\s*->\s*/g, ' -> ');
  out = out.replace(/\s+/g, ' ').trim();
  if (!caseSensitive) {
    out = out.toLowerCase();
  }
  return out;
}

export function normalizeChemicalCompact(raw: string, caseSensitive = false): string {
  return normalizeChemicalText(raw, caseSensitive).replace(/[\s-]/g, '');
}

export function sanitizeAnswerForQuestion(question: Question, raw: unknown): UserAnswer {
  if (raw === null || raw === undefined) return null;
  if (question.questionType === 'mcq') {
    if (typeof raw === 'string' && MCQ_KEYS.includes(raw as McqOptionKey)) {
      return raw as McqOptionKey;
    }
    return null;
  }
  if (question.questionType === 'true_false') {
    if (typeof raw === 'object' && !Array.isArray(raw)) {
      const record = raw as Record<string, unknown>;
      const clean: PartialTfAnswer = {};
      let hasAny = false;
      for (const k of STATEMENT_KEYS) {
        if (typeof record[k] === 'boolean') {
          clean[k] = record[k] as boolean;
          hasAny = true;
        }
      }
      return hasAny ? clean : null;
    }
    return null;
  }
  // short_answer
  const cfg = question.shortAnswerConfig;
  if (!cfg || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  if (cfg.mode === 'calculation') {
    if (typeof record.value !== 'string') return null;
    const trimmed = record.value.trim().slice(0, 60);
    return trimmed ? { mode: 'calculation', value: trimmed } : null;
  }
  if (cfg.mode === 'select_count') {
    if (!Array.isArray(record.selectedIds)) return null;
    const allowedIds = new Set(cfg.items.map((it) => it.id));
    const selectedIds = Array.from(
      new Set(
        record.selectedIds.filter(
          (id): id is string => typeof id === 'string' && allowedIds.has(id),
        ),
      ),
    );
    const countInput =
      typeof record.countInput === 'string' ? record.countInput.trim().slice(0, 30) : undefined;
    return {
      mode: 'select_count',
      selectedIds,
      ...(countInput !== undefined ? { countInput } : {}),
    };
  }
  if (typeof record.value !== 'string') return null;
  const trimmed = record.value.trim().slice(0, 200);
  return trimmed ? { mode: 'text', value: trimmed } : null;
}

export function isQuestionAnswered(question: Question, answer: UserAnswer): boolean {
  if (!answer) return false;
  if (question.questionType === 'mcq') {
    return typeof answer === 'string' && MCQ_KEYS.includes(answer);
  }
  if (question.questionType === 'true_false') {
    if (typeof answer === 'object' && !('mode' in answer)) {
      return STATEMENT_KEYS.every((k) => typeof answer[k] === 'boolean');
    }
    return false;
  }
  if (typeof answer === 'object' && 'mode' in answer) {
    if (answer.mode === 'calculation') return parseFlexibleNumber(answer.value) !== null;
    if (answer.mode === 'select_count') return answer.selectedIds.length > 0;
    if (answer.mode === 'text') return answer.value.trim().length > 0;
  }
  return false;
}

export function gradeSingleQuestion(
  question: Question,
  rawAnswer: unknown,
  config: ScoringConfig,
): GradedQuestionItem {
  const userAnswer = sanitizeAnswerForQuestion(question, rawAnswer);
  const maxPoints = round2(config.basePointsPerQuestion);
  let earnedPoints = 0;
  let isFullyCorrect = false;
  let isPartiallyCorrect = false;
  let correctStatementsCount: number | null = null;

  if (question.questionType === 'mcq') {
    if (userAnswer === question.correctAnswer) {
      isFullyCorrect = true;
      earnedPoints = maxPoints;
    }
  } else if (question.questionType === 'true_false') {
    const expected = question.correctAnswer as TfAnswer;
    const provided = (
      userAnswer && typeof userAnswer === 'object' && !('mode' in userAnswer) ? userAnswer : {}
    ) as PartialTfAnswer;
    let matched = 0;
    for (const k of STATEMENT_KEYS) {
      if (typeof provided[k] === 'boolean' && provided[k] === expected[k]) {
        matched += 1;
      }
    }
    correctStatementsCount = matched;
    const factor =
      config.tfScoringMode === 'graduated' ? GRADUATED_FACTORS[matched] : matched * 0.25;
    earnedPoints = round2(config.basePointsPerQuestion * factor);
    if (matched === 4) {
      isFullyCorrect = true;
    } else if (matched > 0) {
      isPartiallyCorrect = true;
    }
  } else if (question.shortAnswerConfig && userAnswer && typeof userAnswer === 'object' && 'mode' in userAnswer) {
    const cfg = question.shortAnswerConfig;
    const ans = userAnswer as ShortAnswerUserAnswer;
    if (cfg.mode === 'calculation' && ans.mode === 'calculation') {
      const parsed = parseFlexibleNumber(ans.value);
      if (parsed !== null && Math.abs(parsed - cfg.expectedNumber) <= cfg.tolerance + 1e-9) {
        isFullyCorrect = true;
        earnedPoints = maxPoints;
      }
    } else if (cfg.mode === 'select_count' && ans.mode === 'select_count') {
      const expectedSet = new Set(cfg.items.filter((it) => it.isCorrect).map((it) => it.id));
      const userSet = new Set(ans.selectedIds);
      const exactSetMatch =
        expectedSet.size === userSet.size &&
        Array.from(expectedSet).every((id) => userSet.has(id));
      if (exactSetMatch) {
        isFullyCorrect = true;
        earnedPoints = maxPoints;
      }
    } else if (cfg.mode === 'text' && ans.mode === 'text') {
      const caseSensitive = Boolean(cfg.caseSensitive);
      const userNorm = normalizeChemicalText(ans.value, caseSensitive);
      const userCompact = normalizeChemicalCompact(ans.value, caseSensitive);
      const matched = cfg.acceptableAnswers.some((acc) => {
        const accNorm = normalizeChemicalText(acc, caseSensitive);
        const accCompact = normalizeChemicalCompact(acc, caseSensitive);
        return userNorm === accNorm || (userCompact.length >= 2 && userCompact === accCompact);
      });
      if (matched) {
        isFullyCorrect = true;
        earnedPoints = maxPoints;
      }
    }
  }

  return {
    ...question,
    userAnswer,
    isFullyCorrect,
    isPartiallyCorrect,
    correctStatementsCount,
    earnedPoints,
    maxPoints,
  };
}

export function sanitizeAndGradeEssayStep(
  step: EssayStep,
  rawAnswer: unknown,
): EssayStepCheckResult | null {
  if (!rawAnswer || typeof rawAnswer !== 'object' || Array.isArray(rawAnswer)) return null;
  const record = rawAnswer as Record<string, unknown>;
  const now = new Date().toISOString();

  if (step.type === 'number') {
    if (typeof record.value !== 'string') return null;
    const trimmed = record.value.trim().slice(0, 60);
    const parsed = parseFlexibleNumber(trimmed);
    if (parsed === null) return null;
    const isCorrect = Math.abs(parsed - step.expectedNumber) <= step.tolerance + 1e-9;
    return {
      stepId: step.id,
      isCorrect,
      userAnswer: { type: 'number', value: trimmed },
      displayAnswer: step.displayAnswer,
      explanationMd: step.explanationMd,
      checkedAt: now,
    };
  }

  if (step.type === 'coefficients') {
    if (!Array.isArray(record.values) || record.values.length !== step.expectedCoefficients.length) {
      return null;
    }
    const strValues = record.values.map((v) => (typeof v === 'string' ? v.trim().slice(0, 12) : ''));
    const parsedNums = strValues.map((s) => (s === '' ? 1 : Number.parseInt(s, 10)));
    if (parsedNums.some((n) => !Number.isInteger(n) || n < 1 || n > 100)) {
      return null;
    }
    const candidates = [step.expectedCoefficients, ...(step.alternateCoefficients ?? [])];
    // Accept exact canonical balance OR any positive integer multiple of balanced coefficients
    const isCorrect = candidates.some((expected) => {
      if (expected.length !== parsedNums.length) return false;
      const ratio = parsedNums[0] / expected[0];
      if (!Number.isInteger(ratio) || ratio < 1) return false;
      return expected.every((coeff, idx) => parsedNums[idx] === coeff * ratio);
    });
    return {
      stepId: step.id,
      isCorrect,
      userAnswer: { type: 'coefficients', values: strValues.map((s) => (s === '' ? '1' : s)) },
      displayAnswer: step.displayAnswer,
      explanationMd: step.explanationMd,
      checkedAt: now,
    };
  }

  if (step.type === 'text') {
    if (typeof record.value !== 'string') return null;
    const trimmed = record.value.trim().slice(0, 300);
    if (!trimmed) return null;
    const userNorm = normalizeChemicalText(trimmed, false);
    const userCompact = normalizeChemicalCompact(trimmed, false);
    const isCorrect = step.acceptableAnswers.some((acc) => {
      const accNorm = normalizeChemicalText(acc, false);
      const accCompact = normalizeChemicalCompact(acc, false);
      return userNorm === accNorm || (userCompact.length >= 2 && userCompact === accCompact);
    });
    return {
      stepId: step.id,
      isCorrect,
      userAnswer: { type: 'text', value: trimmed },
      displayAnswer: step.displayAnswer,
      explanationMd: step.explanationMd,
      checkedAt: now,
    };
  }

  if (step.type === 'multi_select') {
    if (!Array.isArray(record.selectedIds)) return null;
    const allowedIds = new Set(step.options.map((o) => o.id));
    const selectedIds = Array.from(
      new Set(
        record.selectedIds.filter(
          (id): id is string => typeof id === 'string' && allowedIds.has(id),
        ),
      ),
    );
    if (selectedIds.length === 0) return null;
    const expectedSet = new Set(step.options.filter((o) => o.isCorrect).map((o) => o.id));
    const userSet = new Set(selectedIds);
    const isCorrect =
      expectedSet.size === userSet.size &&
      Array.from(expectedSet).every((id) => userSet.has(id));
    return {
      stepId: step.id,
      isCorrect,
      userAnswer: { type: 'multi_select', selectedIds },
      displayAnswer: step.displayAnswer,
      explanationMd: step.explanationMd,
      optionFeedback: step.options.map((o) => ({
        id: o.id,
        isCorrect: o.isCorrect,
        explanation: o.explanation,
      })),
      checkedAt: now,
    };
  }

  if (step.type === 'self_check') {
    if (typeof record.text !== 'string') return null;
    const trimmed = record.text.trim().slice(0, 8000);
    if (trimmed.length < 5) return null;
    const allowedRubricIds = new Set(step.rubric.map((r) => r.id));
    const rawChecked = Array.isArray(record.checkedCriterionIds) ? record.checkedCriterionIds : [];
    const checkedCriterionIds = Array.from(
      new Set(
        rawChecked.filter(
          (id): id is string => typeof id === 'string' && allowedRubricIds.has(id),
        ),
      ),
    );
    const maxSelfScore = round2(step.rubric.reduce((sum, r) => sum + r.points, 0));
    const selfScore = round2(
      step.rubric
        .filter((r) => checkedCriterionIds.includes(r.id))
        .reduce((sum, r) => sum + r.points, 0),
    );
    return {
      stepId: step.id,
      // Self-check essays are NEVER marked wrong by literal string matching;
      // submitting a valid written response completes the step and unlocks rubric self-evaluation.
      isCorrect: true,
      userAnswer: { type: 'self_check', text: trimmed, checkedCriterionIds },
      displayAnswer: step.displayAnswer,
      explanationMd: step.explanationMd,
      rubric: step.rubric,
      selfScore,
      maxSelfScore,
      checkedAt: now,
    };
  }

  return null;
}

export function computeLiveProgress(
  snapshots: Question[],
  answers: AnswersMap,
  config: ScoringConfig,
): { gradedItems: Record<string, GradedQuestionItem>; liveStats: LiveAttemptStats } {
  const gradedItems: Record<string, GradedQuestionItem> = {};
  let answeredCount = 0;
  let correctCount = 0;
  let partialCount = 0;
  let wrongCount = 0;
  let tfStatementsCorrect = 0;
  let tfStatementsTotal = 0;
  let accuracyPointsRaw = 0;

  for (const question of snapshots) {
    const userAnswer = sanitizeAnswerForQuestion(question, answers[question.id]);
    if (!isQuestionAnswered(question, userAnswer)) continue;

    const item = gradeSingleQuestion(question, userAnswer, config);
    gradedItems[question.id] = item;
    answeredCount += 1;
    accuracyPointsRaw += item.earnedPoints;

    if (item.isFullyCorrect) correctCount += 1;
    else if (item.isPartiallyCorrect) partialCount += 1;
    else wrongCount += 1;

    if (question.questionType === 'true_false') {
      tfStatementsTotal += 4;
      tfStatementsCorrect += item.correctStatementsCount ?? 0;
    }
  }

  const accuracyPoints = round2(accuracyPointsRaw);
  const maxAnsweredPoints = round2(answeredCount * config.basePointsPerQuestion);
  const accuracyRatio = maxAnsweredPoints > 0 ? accuracyPoints / maxAnsweredPoints : 0;

  return {
    gradedItems,
    liveStats: {
      answeredCount,
      correctCount,
      partialCount,
      wrongCount,
      totalQuestions: snapshots.length,
      tfStatementsCorrect,
      tfStatementsTotal,
      accuracyPoints,
      maxAnsweredPoints,
      accuracyPercent: round1(accuracyRatio * 100),
      score: accuracyPoints,
    },
  };
}

export interface GradeResult {
  cleanAnswers: AnswersMap;
  items: GradedQuestionItem[];
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  answeredCount: number;
  tfStatementsCorrect: number;
  tfStatementsTotal: number;
  accuracyPoints: number;
  maxAccuracyPoints: number;
  speedBonus: number;
  accuracyPercent: number;
  score: number;
}

export function gradeAttempt(
  snapshots: Question[],
  rawAnswers: Record<string, unknown>,
  completionTimeSec: number,
  config: ScoringConfig,
  options: { onlyAnswered?: boolean } = {},
): GradeResult {
  const safeDuration = Math.max(0, Math.floor(completionTimeSec));
  const cleanAnswers: AnswersMap = {};
  const items: GradedQuestionItem[] = [];

  let correctCount = 0;
  let partialCount = 0;
  let wrongCount = 0;
  let answeredCount = 0;
  let tfStatementsCorrect = 0;
  let tfStatementsTotal = 0;
  let accuracyPointsRaw = 0;

  for (const question of snapshots) {
    const userAnswer = sanitizeAnswerForQuestion(question, rawAnswers?.[question.id]);
    const answered = isQuestionAnswered(question, userAnswer);
    if (options.onlyAnswered && !answered) {
      continue;
    }
    if (userAnswer !== null) {
      cleanAnswers[question.id] = userAnswer;
    }
    if (answered) {
      answeredCount += 1;
    }

    const item = gradeSingleQuestion(question, userAnswer, config);
    accuracyPointsRaw += item.earnedPoints;

    if (item.isFullyCorrect) correctCount += 1;
    else if (item.isPartiallyCorrect) partialCount += 1;
    else wrongCount += 1;

    if (question.questionType === 'true_false') {
      tfStatementsTotal += 4;
      tfStatementsCorrect += item.correctStatementsCount ?? 0;
    }

    items.push(item);
  }

  const gradedTotal = items.length;
  const accuracyPoints = round2(accuracyPointsRaw);
  const maxAccuracyPoints = round2(gradedTotal * config.basePointsPerQuestion);
  const accuracyRatio = maxAccuracyPoints > 0 ? accuracyPoints / maxAccuracyPoints : 0;
  const accuracyPercent = round1(accuracyRatio * 100);

  const targetSeconds = Math.max(1, gradedTotal * config.targetSecondsPerQuestion);
  const speedRatio = Math.max(0, Math.min(1, (targetSeconds - safeDuration) / targetSeconds));
  const speedBonus =
    accuracyPoints > 0 && config.speedBonusMax > 0
      ? round2(accuracyRatio * config.speedBonusMax * speedRatio)
      : 0;

  const score = round2(accuracyPoints + speedBonus);

  return {
    cleanAnswers,
    items,
    correctCount,
    partialCount,
    wrongCount,
    answeredCount,
    tfStatementsCorrect,
    tfStatementsTotal,
    accuracyPoints,
    maxAccuracyPoints,
    speedBonus,
    accuracyPercent,
    score,
  };
}
