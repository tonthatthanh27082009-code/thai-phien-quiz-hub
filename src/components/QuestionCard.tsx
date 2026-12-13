import { CheckCircle2, MinusCircle, XCircle } from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  getLessonShortLabel,
  QUESTION_TYPE_LABELS,
  SOURCE_LABELS,
  type ClientQuestion,
  type GradedQuestionItem,
  type McqOptionKey,
  type PartialTfAnswer,
  type StatementKey,
  type TfAnswer,
  type UserAnswer,
} from '@shared/types';
import { formatScore } from '../lib/format';

interface QuestionCardProps {
  index: number;
  total: number;
  question: ClientQuestion;
  draftAnswer: UserAnswer | undefined;
  gradedResult: GradedQuestionItem | null;
  submitting: boolean;
  onSelectMcq: (key: McqOptionKey) => void;
  onChangeTfDraft: (next: PartialTfAnswer) => void;
}

const MCQ_KEYS: McqOptionKey[] = ['A', 'B', 'C', 'D'];
const STMT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

export function QuestionCard({
  index,
  total,
  question,
  draftAnswer,
  gradedResult,
  submitting,
  onSelectMcq,
  onChangeTfDraft,
}: QuestionCardProps) {
  const lessonLabel = getLessonShortLabel(question.lesson);
  const isLocked = Boolean(gradedResult) || submitting;

  const activeAnswer = gradedResult ? gradedResult.userAnswer : draftAnswer;
  const tfValue: PartialTfAnswer =
    question.questionType === 'true_false' && activeAnswer && typeof activeAnswer === 'object'
      ? activeAnswer
      : {};
  const tfFilledCount = STMT_KEYS.filter((k) => typeof tfValue[k] === 'boolean').length;

  function handleTfSelect(key: StatementKey, value: boolean) {
    if (isLocked) return;
    onChangeTfDraft({
      ...tfValue,
      [key]: value,
    });
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-accent">
          Câu {index + 1} / {total}
        </span>
        <span className="text-slate-300">•</span>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
          {lessonLabel}
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
          {QUESTION_TYPE_LABELS[question.questionType]}
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-500">
          {DIFFICULTY_LABELS[question.difficulty]}
        </span>
      </div>

      <h2 className="mt-4 whitespace-pre-line text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
        {question.questionText}
      </h2>

      {question.passage && (
        <blockquote className="mt-4 whitespace-pre-line rounded-lg border-l-4 border-accent/60 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
          {question.passage}
        </blockquote>
      )}

      {question.questionType === 'mcq' && question.options && (
        <div className="mt-5 space-y-2.5" role="radiogroup" aria-label={`Câu ${index + 1}`}>
          {MCQ_KEYS.map((key) => {
            const isSelected = activeAnswer === key;
            const isCorrectChoice = gradedResult?.correctAnswer === key;
            const isWrongSelected = Boolean(gradedResult) && isSelected && !isCorrectChoice;

            let cardClasses =
              'border-slate-200 bg-white text-slate-800 hover:border-accent/60 hover:bg-blue-50/40';
            let badgeClasses = 'border border-slate-300 bg-white text-slate-700';

            if (gradedResult) {
              if (isCorrectChoice) {
                cardClasses = 'border-green-500 bg-green-50 text-green-950 font-medium';
                badgeClasses = 'bg-green-600 text-white';
              } else if (isWrongSelected) {
                cardClasses = 'border-red-400 bg-red-50 text-red-950';
                badgeClasses = 'bg-red-600 text-white';
              } else {
                cardClasses = 'border-slate-200 bg-slate-50/60 text-slate-500';
                badgeClasses = 'border border-slate-200 bg-white text-slate-400';
              }
            } else if (isSelected) {
              cardClasses = 'border-accent bg-blue-50 text-slate-900';
              badgeClasses = 'bg-accent text-white';
            }

            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isLocked}
                onClick={() => onSelectMcq(key)}
                className={`flex min-h-12 w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm leading-relaxed transition-colors sm:text-[15px] ${
                  isLocked ? 'cursor-default' : 'cursor-pointer'
                } ${cardClasses}`}
              >
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${badgeClasses}`}
                >
                  {key}
                </span>
                <span className="flex-1">{question.options![key]}</span>
                {gradedResult && isCorrectChoice && (
                  <span className="shrink-0 self-center text-xs font-semibold text-green-700">
                    Đáp án đúng
                  </span>
                )}
                {isWrongSelected && (
                  <span className="shrink-0 self-center text-xs font-semibold text-red-700">
                    Bạn chọn
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {question.questionType === 'true_false' && question.statements && (
        <div className="mt-5 space-y-3">
          {STMT_KEYS.map((key) => {
            const current = tfValue[key];
            const expected = gradedResult
              ? (gradedResult.correctAnswer as TfAnswer)[key]
              : undefined;
            const stmtCorrect = gradedResult !== null && current === expected;

            let rowClasses = 'border-slate-200 bg-white';
            if (gradedResult) {
              rowClasses = stmtCorrect
                ? 'border-green-300 bg-green-50/70'
                : 'border-red-300 bg-red-50/70';
            }

            return (
              <div
                key={key}
                className={`flex flex-col gap-3 rounded-lg border p-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:p-4 ${rowClasses}`}
              >
                <div className="flex-1">
                  <p className="text-sm leading-relaxed text-slate-800 sm:text-[15px]">
                    <strong className="mr-1.5 text-slate-900">{key})</strong>
                    {question.statements![key]}
                  </p>
                  {gradedResult && (
                    <p className="mt-1.5 text-xs font-medium">
                      <span className={stmtCorrect ? 'text-green-700' : 'text-red-700'}>
                        {stmtCorrect ? 'Chính xác' : 'Chưa chính xác'}
                      </span>
                      <span className="text-slate-500"> · Đáp án đúng: </span>
                      <strong className="text-slate-900">{expected ? 'Đúng' : 'Sai'}</strong>
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 gap-2" role="group" aria-label={`Ý ${key}`}>
                  {([true, false] as const).map((val) => {
                    const isPicked = current === val;
                    let btnCls = 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50';
                    if (gradedResult) {
                      if (isPicked && val === expected) {
                        btnCls = 'border-green-600 bg-green-600 text-white';
                      } else if (isPicked && val !== expected) {
                        btnCls = 'border-red-500 bg-red-600 text-white';
                      } else if (!isPicked && val === expected) {
                        btnCls = 'border-green-500 bg-green-100 text-green-900';
                      } else {
                        btnCls = 'border-slate-200 bg-white/70 text-slate-400';
                      }
                    } else if (isPicked) {
                      btnCls = 'border-accent bg-accent text-white';
                    }

                    return (
                      <button
                        key={String(val)}
                        type="button"
                        disabled={isLocked}
                        aria-pressed={isPicked}
                        onClick={() => handleTfSelect(key, val)}
                        className={`min-h-10 flex-1 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors sm:w-20 sm:flex-none ${
                          isLocked ? 'cursor-default' : 'cursor-pointer'
                        } ${btnCls}`}
                      >
                        {val ? 'Đúng' : 'Sai'}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {!gradedResult && (
            <p className="text-xs text-slate-500">
              {submitting
                ? 'Đang chấm điểm...'
                : `Đã chọn ${tfFilledCount}/4 ý — chọn đủ Đúng/Sai cho cả 4 ý để chấm điểm tức thì.`}
            </p>
          )}
        </div>
      )}

      {submitting && !gradedResult && question.questionType === 'mcq' && (
        <p className="mt-4 text-xs font-medium text-slate-500">Đang chấm điểm...</p>
      )}

      {gradedResult && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-5 rounded-xl border p-4 ${
            gradedResult.isFullyCorrect
              ? 'border-green-200 bg-green-50/80'
              : gradedResult.isPartiallyCorrect
                ? 'border-amber-200 bg-amber-50/80'
                : 'border-red-200 bg-red-50/80'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {gradedResult.isFullyCorrect ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-green-700" />
              ) : gradedResult.isPartiallyCorrect ? (
                <MinusCircle className="h-5 w-5 shrink-0 text-amber-700" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 text-red-700" />
              )}
              <span
                className={`text-sm font-bold sm:text-base ${
                  gradedResult.isFullyCorrect
                    ? 'text-green-900'
                    : gradedResult.isPartiallyCorrect
                      ? 'text-amber-950'
                      : 'text-red-900'
                }`}
              >
                {gradedResult.isFullyCorrect
                  ? 'Chính xác!'
                  : gradedResult.isPartiallyCorrect
                    ? `Đúng ${gradedResult.correctStatementsCount}/4 ý`
                    : 'Chưa chính xác'}
              </span>
            </div>

            <span
              className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                gradedResult.earnedPoints > 0
                  ? 'bg-white text-green-800 ring-1 ring-green-200'
                  : 'bg-white text-red-700 ring-1 ring-red-200'
              }`}
            >
              +{formatScore(gradedResult.earnedPoints)} điểm
            </span>
          </div>

          <p className="mt-2 text-xs font-semibold text-slate-800 sm:text-sm">
            Đáp án đúng:{' '}
            {gradedResult.questionType === 'mcq' && gradedResult.options ? (
              <span>
                {String(gradedResult.correctAnswer)}.{' '}
                {gradedResult.options[gradedResult.correctAnswer as McqOptionKey]}
              </span>
            ) : (
              <span>
                {STMT_KEYS.map(
                  (k) =>
                    `${k}) ${(gradedResult.correctAnswer as TfAnswer)[k] ? 'Đúng' : 'Sai'}`,
                ).join(' · ')}
              </span>
            )}
          </p>

          <div className="mt-2.5 border-t border-slate-200/80 pt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <strong className="text-slate-900">Giải thích:</strong> {gradedResult.explanation}
            <span className="mt-1 block text-[11px] text-slate-500">
              Nguồn: {SOURCE_LABELS[gradedResult.source]} — {gradedResult.sourceRef} (
              {gradedResult.id})
            </span>
          </div>
        </div>
      )}
    </article>
  );
}
