import crypto from 'node:crypto';
import type {
  AdminHistoryEssay,
  ClientHistoryRecallGroup,
  HistoryOptionMistakeRecord,
  HistoryQuestionNumber,
  HistoryRecallGroup,
  HistoryRecallGroupGradeResult,
  HistoryRecallMistakeSummary,
  HistoryRecallMode,
  HistoryRecallOption,
  HistoryRecallOptionFeedback,
} from '../shared/types.js';

export const HISTORY_RECALL_MAX_POINTS_PER_GROUP = 10;

export interface StoredHistoryRecallProgress {
  optionMistakes: Record<string, HistoryOptionMistakeRecord>;
  masteredGroupIds: string[];
  totalPracticeRuns: number;
  lastPracticedAt: string | null;
}

export function emptyHistoryRecallProgress(): StoredHistoryRecallProgress {
  return {
    optionMistakes: {},
    masteredGroupIds: [],
    totalPracticeRuns: 0,
    lastPracticedAt: null,
  };
}

export function parseStoredHistoryRecallProgress(raw: string | null | undefined): StoredHistoryRecallProgress {
  if (!raw) return emptyHistoryRecallProgress();
  try {
    const parsed = JSON.parse(raw) as Partial<StoredHistoryRecallProgress>;
    return {
      optionMistakes:
        parsed && typeof parsed.optionMistakes === 'object' && parsed.optionMistakes !== null
          ? parsed.optionMistakes
          : {},
      masteredGroupIds: Array.isArray(parsed?.masteredGroupIds)
        ? parsed.masteredGroupIds.filter((v): v is string => typeof v === 'string')
        : [],
      totalPracticeRuns:
        typeof parsed?.totalPracticeRuns === 'number' && Number.isFinite(parsed.totalPracticeRuns)
          ? parsed.totalPracticeRuns
          : 0,
      lastPracticedAt: typeof parsed?.lastPracticedAt === 'string' ? parsed.lastPracticedAt : null,
    };
  } catch {
    return emptyHistoryRecallProgress();
  }
}

export function shuffleCrypto<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Transparent scoring rule for History Recall selection groups (max 10 pts/group, min 0):
 * - Every correct point selected earns +10 / C points.
 * - Every correct point missed forfeits 10 / C points (impossible to get full marks if any missed).
 * - Every distractor wrongly selected deducts -10 / min(C, D) points (anti-guessing penalty:
 *   always at least -10 / C, and selecting ALL options ALWAYS scores 0 regardless of C vs D).
 * - Clamped to [0, 10]; full 10/10 is ONLY achieved when all C correct points are chosen and 0 distractors.
 */
export function gradeHistoryRecallGroup(
  essay: Pick<AdminHistoryEssay, 'id' | 'questionNumber'>,
  group: HistoryRecallGroup,
  rawSelectedIds: string[],
  useRephrasedText: boolean,
): HistoryRecallGroupGradeResult {
  const validIds = new Set(group.options.map((o) => o.id));
  const safeSelected = Array.isArray(rawSelectedIds) ? rawSelectedIds : [];
  const selectedSet = new Set(
    safeSelected.filter((id): id is string => typeof id === 'string' && validIds.has(id)),
  );

  const correctOptions = group.options.filter((o) => o.isCorrect);
  const correctTotal = correctOptions.length;
  const distractorTotal = group.options.length - correctTotal;
  let correctPicked = 0;
  let missedCount = 0;
  let wrongPicked = 0;

  const optionFeedback: HistoryRecallOptionFeedback[] = group.options.map((opt) => {
    const selected = selectedSet.has(opt.id);
    let status: HistoryRecallOptionFeedback['status'];
    if (opt.isCorrect && selected) {
      correctPicked += 1;
      status = 'correct_picked';
    } else if (opt.isCorrect && !selected) {
      missedCount += 1;
      status = 'missed_correct';
    } else if (!opt.isCorrect && selected) {
      wrongPicked += 1;
      status = 'wrong_picked';
    } else {
      status = 'correct_ignored';
    }

    return {
      id: opt.id,
      text: useRephrasedText ? opt.rephrasedText : opt.text,
      isCorrect: opt.isCorrect,
      selected,
      status,
      sourcePointCode: opt.sourcePointCode ?? null,
      distractorType: opt.distractorType ?? null,
      explanation: opt.explanation,
    };
  });

  const maxScore = HISTORY_RECALL_MAX_POINTS_PER_GROUP;
  const penaltyDenom =
    distractorTotal > 0 ? Math.min(correctTotal, distractorTotal) : correctTotal;
  const rawScore =
    correctTotal > 0
      ? maxScore * (correctPicked / correctTotal - wrongPicked / penaltyDenom)
      : 0;
  const score = Math.max(0, Math.min(maxScore, round2(rawScore)));
  const isPerfect = correctTotal > 0 && correctPicked === correctTotal && wrongPicked === 0;

  return {
    essayId: essay.id,
    questionNumber: essay.questionNumber,
    groupId: group.id,
    title: group.title,
    sectionLabel: group.sectionLabel,
    prompt: useRephrasedText ? group.rephrasedPrompt : group.prompt,
    score,
    maxScore,
    correctTotal,
    correctPicked,
    missedCount,
    wrongPicked,
    isPerfect,
    referenceAnswerMd: group.referenceAnswerMd,
    optionFeedback,
  };
}

export function applyGradeResultToProgress(
  progress: StoredHistoryRecallProgress,
  essay: AdminHistoryEssay,
  group: HistoryRecallGroup,
  result: HistoryRecallGroupGradeResult,
  nowIso: string,
): StoredHistoryRecallProgress {
  const nextMistakes: Record<string, HistoryOptionMistakeRecord> = { ...progress.optionMistakes };
  const masteredSet = new Set(progress.masteredGroupIds);

  if (result.isPerfect) {
    masteredSet.add(group.id);
  }

  for (const fb of result.optionFeedback) {
    const key = `${group.id}::${fb.id}`;
    const existing = nextMistakes[key];

    if (fb.status === 'missed_correct' || fb.status === 'wrong_picked') {
      nextMistakes[key] = {
        essayId: essay.id,
        questionNumber: essay.questionNumber,
        groupId: group.id,
        groupTitle: group.title,
        optionId: fb.id,
        isCorrectOption: fb.isCorrect,
        missedCount: (existing?.missedCount ?? 0) + (fb.status === 'missed_correct' ? 1 : 0),
        wrongPickedCount:
          (existing?.wrongPickedCount ?? 0) + (fb.status === 'wrong_picked' ? 1 : 0),
        needsReview: true,
        lastMistakeAt: nowIso,
        lastMasteredAt: existing?.lastMasteredAt ?? null,
      };
    } else if (existing && existing.needsReview) {
      // Student answered a previously mistaken item accurately -> clear active review flag
      nextMistakes[key] = {
        ...existing,
        needsReview: false,
        lastMasteredAt: nowIso,
      };
    }
  }

  return {
    optionMistakes: nextMistakes,
    masteredGroupIds: Array.from(masteredSet),
    totalPracticeRuns: progress.totalPracticeRuns + 1,
    lastPracticedAt: nowIso,
  };
}

export function buildMistakeSummary(
  essays: AdminHistoryEssay[],
  progressMap: Map<string, StoredHistoryRecallProgress>,
): HistoryRecallMistakeSummary {
  const optionLookup = new Map<
    string,
    { essay: AdminHistoryEssay; group: HistoryRecallGroup; option: HistoryRecallOption }
  >();
  let totalGroupCount = 0;

  for (const essay of essays) {
    if (!essay.recallEnabled) continue;
    for (const group of essay.recallGroups) {
      totalGroupCount += 1;
      for (const option of group.options) {
        optionLookup.set(`${group.id}::${option.id}`, { essay, group, option });
      }
    }
  }

  let totalTrackedMistakes = 0;
  let activeReviewCount = 0;
  let missedCorrectActiveCount = 0;
  let wrongDistractorActiveCount = 0;
  let masteredMistakeCount = 0;
  const completedGroups = new Set<string>();
  const weakItems: HistoryRecallMistakeSummary['weakItems'] = [];

  for (const essay of essays) {
    if (!essay.recallEnabled) continue;
    const prog = progressMap.get(essay.id);
    if (!prog) continue;
    for (const gId of prog.masteredGroupIds) {
      if (essay.recallGroups.some((g) => g.id === gId)) {
        completedGroups.add(gId);
      }
    }
    for (const [key, rec] of Object.entries(prog.optionMistakes)) {
      const meta = optionLookup.get(key);
      if (!meta) continue;
      const totalForOption = rec.missedCount + rec.wrongPickedCount;
      if (totalForOption <= 0) continue;
      totalTrackedMistakes += 1;

      if (rec.needsReview) {
        activeReviewCount += 1;
        if (meta.option.isCorrect) {
          missedCorrectActiveCount += 1;
        } else {
          wrongDistractorActiveCount += 1;
        }
        weakItems.push({
          essayId: meta.essay.id,
          questionNumber: meta.essay.questionNumber,
          groupId: meta.group.id,
          groupTitle: meta.group.title,
          optionId: meta.option.id,
          kind: meta.option.isCorrect ? 'missed_correct' : 'wrong_distractor',
          labelPreview: meta.option.text,
          mistakeCount: totalForOption,
        });
      } else {
        masteredMistakeCount += 1;
      }
    }
  }

  weakItems.sort((a, b) => b.mistakeCount - a.mistakeCount);

  return {
    totalTrackedMistakes,
    activeReviewCount,
    missedCorrectActiveCount,
    wrongDistractorActiveCount,
    masteredMistakeCount,
    completedGroupCount: completedGroups.size,
    totalGroupCount,
    weakItems,
  };
}

/**
 * Builds shuffled client-safe recall groups (ZERO answer leakage!) for each of the 3 modes:
 * - single_question: all groups of Câu 2, Câu 3, or Câu 4, with option order shuffled fresh every request
 * - mixed_exam: all groups from Câu 2 + Câu 3 + Câu 4 shuffled together + option order shuffled
 * - mistake_review: groups containing active weak/missed options rendered with REPHRASED wording
 *   (prompt + options rephrased, shuffled fresh, never repeating verbatim)
 * Optional `useRephrasedOverride` lets students also practice Mode 1 & Mode 2 with semantically
 * equivalent rephrased wording instead of verbatim text.
 */
export function buildClientRecallGroups(
  essays: AdminHistoryEssay[],
  progressMap: Map<string, StoredHistoryRecallProgress>,
  mode: HistoryRecallMode,
  questionNumberFilter?: HistoryQuestionNumber,
  useRephrasedOverride = false,
): ClientHistoryRecallGroup[] {
  const activeEssays = essays.filter((e) => e.status === 'published' && e.recallEnabled);

  if (mode === 'single_question') {
    const filtered = questionNumberFilter
      ? activeEssays.filter((e) => e.questionNumber === questionNumberFilter)
      : activeEssays;
    const out: ClientHistoryRecallGroup[] = [];
    for (const essay of filtered) {
      for (const group of essay.recallGroups) {
        out.push({
          essayId: essay.id,
          questionNumber: essay.questionNumber,
          essayTitle: essay.title,
          groupId: group.id,
          title: group.title,
          sectionLabel: group.sectionLabel,
          prompt: useRephrasedOverride ? group.rephrasedPrompt : group.prompt,
          isRephrased: useRephrasedOverride,
          options: shuffleCrypto(group.options).map((o) => ({
            id: o.id,
            text: useRephrasedOverride ? o.rephrasedText : o.text,
          })),
        });
      }
    }
    return out;
  }

  if (mode === 'mixed_exam') {
    const all: ClientHistoryRecallGroup[] = [];
    for (const essay of activeEssays) {
      for (const group of essay.recallGroups) {
        all.push({
          essayId: essay.id,
          questionNumber: essay.questionNumber,
          essayTitle: essay.title,
          groupId: group.id,
          title: group.title,
          sectionLabel: group.sectionLabel,
          prompt: useRephrasedOverride ? group.rephrasedPrompt : group.prompt,
          isRephrased: useRephrasedOverride,
          options: shuffleCrypto(group.options).map((o) => ({
            id: o.id,
            text: useRephrasedOverride ? o.rephrasedText : o.text,
          })),
        });
      }
    }
    return shuffleCrypto(all);
  }

  // Mode 3: mistake_review — rephrased prompt & options for every group containing active mistakes
  const reviewGroups: ClientHistoryRecallGroup[] = [];
  for (const essay of activeEssays) {
    const prog = progressMap.get(essay.id);
    if (!prog) continue;
    for (const group of essay.recallGroups) {
      const activeWeakIds = group.options
        .filter((opt) => prog.optionMistakes[`${group.id}::${opt.id}`]?.needsReview)
        .map((opt) => opt.id);
      if (activeWeakIds.length === 0) continue;

      reviewGroups.push({
        essayId: essay.id,
        questionNumber: essay.questionNumber,
        essayTitle: essay.title,
        groupId: group.id,
        title: `${group.title} (Diễn đạt ôn tập)`,
        sectionLabel: group.sectionLabel,
        prompt: group.rephrasedPrompt,
        isRephrased: true,
        weakOptionCount: activeWeakIds.length,
        options: shuffleCrypto(group.options).map((o) => ({
          id: o.id,
          text: o.rephrasedText,
        })),
      });
    }
  }

  return shuffleCrypto(reviewGroups);
}
