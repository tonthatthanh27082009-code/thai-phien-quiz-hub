import type {
  AnswersMap,
  GradedQuestionItem,
  LiveAttemptStats,
  McqOptionKey,
  PartialTfAnswer,
  Question,
  ScoringConfig,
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

export function sanitizeAnswerForQuestion(question: Question, raw: unknown): UserAnswer {
  if (raw === null || raw === undefined) return null;
  if (question.questionType === 'mcq') {
    if (typeof raw === 'string' && MCQ_KEYS.includes(raw as McqOptionKey)) {
      return raw as McqOptionKey;
    }
    return null;
  }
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

export function isQuestionAnswered(question: Question, answer: UserAnswer): boolean {
  if (!answer) return false;
  if (question.questionType === 'mcq') {
    return typeof answer === 'string' && MCQ_KEYS.includes(answer);
  }
  if (typeof answer === 'object') {
    return STATEMENT_KEYS.every((k) => typeof answer[k] === 'boolean');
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
  } else {
    const expected = question.correctAnswer as TfAnswer;
    const provided = (
      userAnswer && typeof userAnswer === 'object' ? userAnswer : {}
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
