import { Check, CheckCircle2, MinusCircle, Send, XCircle } from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  getLessonShortLabel,
  QUESTION_TYPE_LABELS,
  SHORT_ANSWER_MODE_LABELS,
  SOURCE_LABELS,
  type ClientQuestion,
  type GradedQuestionItem,
  type McqOptionKey,
  type PartialTfAnswer,
  type ShortAnswerUserAnswer,
  type StatementKey,
  type TfAnswer,
  type UserAnswer,
} from '@shared/types';
import { formatScore } from '../lib/format';
import { ChemText, formatCalculationDisplay } from './ChemTextRenderer';
import { MarkdownRenderer } from './MarkdownRenderer';

function hasMarkdownTable(text: string): boolean {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  for (let i = 0; i < lines.length - 1; i += 1) {
    if (lines[i].includes('|') && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1].trim())) {
      return true;
    }
  }
  return false;
}

interface QuestionCardProps {
  index: number;
  total: number;
  question: ClientQuestion;
  draftAnswer: UserAnswer | undefined;
  gradedResult: GradedQuestionItem | null;
  submitting: boolean;
  onSelectMcq: (key: McqOptionKey) => void;
  onChangeTfDraft: (next: PartialTfAnswer) => void;
  onChangeShortAnswerDraft?: (next: ShortAnswerUserAnswer) => void;
  onSubmitShortAnswer?: (answer: ShortAnswerUserAnswer) => void;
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
  onChangeShortAnswerDraft,
  onSubmitShortAnswer,
}: QuestionCardProps) {
  const lessonLabel = getLessonShortLabel(question.lesson);
  const isLocked = Boolean(gradedResult) || submitting;

  const activeAnswer = gradedResult ? gradedResult.userAnswer : draftAnswer;
  const tfValue: PartialTfAnswer =
    question.questionType === 'true_false' &&
    activeAnswer &&
    typeof activeAnswer === 'object' &&
    !('mode' in activeAnswer)
      ? activeAnswer
      : {};
  const tfFilledCount = STMT_KEYS.filter((k) => typeof tfValue[k] === 'boolean').length;

  const shortAnswerValue: ShortAnswerUserAnswer | null =
    question.questionType === 'short_answer' &&
    activeAnswer &&
    typeof activeAnswer === 'object' &&
    'mode' in activeAnswer
      ? activeAnswer
      : null;

  function handleTfSelect(key: StatementKey, value: boolean) {
    if (isLocked) return;
    onChangeTfDraft({
      ...tfValue,
      [key]: value,
    });
  }

  function handleToggleSelectCountItem(itemId: string) {
    if (isLocked || !onChangeShortAnswerDraft) return;
    const currentIds =
      shortAnswerValue?.mode === 'select_count' ? shortAnswerValue.selectedIds : [];
    const nextIds = currentIds.includes(itemId)
      ? currentIds.filter((id) => id !== itemId)
      : [...currentIds, itemId];
    onChangeShortAnswerDraft({ mode: 'select_count', selectedIds: nextIds });
  }

  function handleSubmitShort(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (isLocked || !onSubmitShortAnswer || !question.shortAnswerConfig) return;
    const cfg = question.shortAnswerConfig;
    if (cfg.mode === 'calculation') {
      const val = shortAnswerValue?.mode === 'calculation' ? shortAnswerValue.value.trim() : '';
      if (!val) return;
      onSubmitShortAnswer({ mode: 'calculation', value: val });
    } else if (cfg.mode === 'select_count') {
      const selectedIds =
        shortAnswerValue?.mode === 'select_count' ? shortAnswerValue.selectedIds : [];
      if (selectedIds.length === 0) return;
      onSubmitShortAnswer({ mode: 'select_count', selectedIds });
    } else {
      const val = shortAnswerValue?.mode === 'text' ? shortAnswerValue.value.trim() : '';
      if (!val) return;
      onSubmitShortAnswer({ mode: 'text', value: val });
    }
  }

  const gradedShortCfg = gradedResult?.shortAnswerConfig ?? null;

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
          {question.questionType === 'short_answer' && question.shortAnswerConfig
            ? ` · ${SHORT_ANSWER_MODE_LABELS[question.shortAnswerConfig.mode]}`
            : ''}
        </span>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-500">
          {DIFFICULTY_LABELS[question.difficulty]}
        </span>
      </div>

      <h2 className="mt-4 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
        <ChemText text={question.questionText} />
      </h2>

      {question.passage &&
        (hasMarkdownTable(question.passage) ? (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/80 p-3">
            <MarkdownRenderer content={question.passage} />
          </div>
        ) : (
          <blockquote className="mt-4 rounded-lg border-l-4 border-accent/60 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
            <ChemText text={question.passage} />
          </blockquote>
        ))}

      {question.media && question.media.length > 0 && (
        <div className="mt-4 space-y-3">
          {question.media.map((m, idx) => (
            <figure
              key={idx}
              className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-center"
            >
              <img
                src={m.url}
                alt={m.alt}
                className="mx-auto max-h-72 w-auto max-w-full rounded bg-white object-contain"
              />
              {m.caption && (
                <figcaption className="mt-2 text-xs text-slate-600">
                  <ChemText text={m.caption} preserveLineBreaks={false} />
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {/* ==================== MCQ ==================== */}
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
                <span className="flex-1">
                  <ChemText text={question.options![key]} />
                </span>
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

      {/* ==================== TRUE / FALSE ==================== */}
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
                    <ChemText text={question.statements![key]} />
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

      {/* ==================== SHORT ANSWER ==================== */}
      {question.questionType === 'short_answer' && question.shortAnswerConfig && (
        <div className="mt-5">
          {/* Mode A: Calculation */}
          {question.shortAnswerConfig.mode === 'calculation' && (
            <form onSubmit={handleSubmitShort} className="space-y-3">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex flex-1 items-center">
                  <input
                    type="text"
                    inputMode="decimal"
                    disabled={isLocked}
                    value={shortAnswerValue?.mode === 'calculation' ? shortAnswerValue.value : ''}
                    onChange={(e) =>
                      onChangeShortAnswerDraft?.({
                        mode: 'calculation',
                        value: e.target.value,
                      })
                    }
                    placeholder="Nhập kết quả số (chấp nhận dấu phẩy hoặc chấm, VD: 1,56)"
                    aria-label="Nhập kết quả tính toán"
                    className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-accent disabled:bg-slate-50 disabled:text-slate-700"
                  />
                  {question.shortAnswerConfig.unit && (
                    <span className="ml-2 shrink-0 rounded-lg border border-slate-200 bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-700 sm:text-sm">
                      {question.shortAnswerConfig.unit}
                    </span>
                  )}
                </div>

                {!gradedResult && (
                  <button
                    type="submit"
                    disabled={
                      isLocked ||
                      !(
                        shortAnswerValue?.mode === 'calculation' &&
                        shortAnswerValue.value.trim().length > 0
                      )
                    }
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Đang chấm...' : 'Kiểm tra đáp án'}
                  </button>
                )}
              </div>

              {question.shortAnswerConfig.roundingNote && (
                <p className="text-xs text-slate-500">
                  Lưu ý: {question.shortAnswerConfig.roundingNote}
                </p>
              )}
            </form>
          )}

          {/* Mode B: Select & Count (Anti-guessing checkboxes + per-option explanations) */}
          {question.shortAnswerConfig.mode === 'select_count' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3.5 py-2.5 text-xs text-slate-700">
                <span className="font-medium text-slate-800">
                  {question.shortAnswerConfig.promptLabel ??
                    'Chọn chính xác tất cả các chất / nhận định thỏa mãn điều kiện:'}
                </span>
                <span className="rounded-md bg-white px-2.5 py-1 font-bold text-accent ring-1 ring-blue-200">
                  Đã chọn:{' '}
                  {shortAnswerValue?.mode === 'select_count'
                    ? shortAnswerValue.selectedIds.length
                    : 0}{' '}
                  mục
                </span>
              </div>

              <div className="space-y-2" role="group" aria-label="Chọn các mục thỏa mãn">
                {question.shortAnswerConfig.items.map((item) => {
                  const selectedIds =
                    shortAnswerValue?.mode === 'select_count' ? shortAnswerValue.selectedIds : [];
                  const isChecked = selectedIds.includes(item.id);
                  const gradedItemDetail =
                    gradedShortCfg?.mode === 'select_count'
                      ? gradedShortCfg.items.find((g) => g.id === item.id)
                      : undefined;

                  let rowCls =
                    'border-slate-200 bg-white text-slate-800 hover:border-accent/60 hover:bg-blue-50/30';
                  let boxCls = 'border-slate-300 bg-white text-transparent';
                  let statusTag: { text: string; cls: string } | null = null;

                  if (gradedItemDetail) {
                    if (isChecked && gradedItemDetail.isCorrect) {
                      rowCls = 'border-green-400 bg-green-50/80 text-green-950';
                      boxCls = 'border-green-600 bg-green-600 text-white';
                      statusTag = { text: 'Chọn đúng', cls: 'bg-green-100 text-green-800' };
                    } else if (isChecked && !gradedItemDetail.isCorrect) {
                      rowCls = 'border-red-400 bg-red-50/80 text-red-950';
                      boxCls = 'border-red-600 bg-red-600 text-white';
                      statusTag = { text: 'Chọn nhầm', cls: 'bg-red-100 text-red-800' };
                    } else if (!isChecked && gradedItemDetail.isCorrect) {
                      rowCls = 'border-amber-400 bg-amber-50/80 text-amber-950';
                      boxCls = 'border-amber-500 bg-amber-100 text-amber-800';
                      statusTag = { text: 'Bị bỏ sót (Đúng)', cls: 'bg-amber-100 text-amber-900' };
                    } else {
                      rowCls = 'border-slate-200 bg-slate-50/70 text-slate-600';
                      boxCls = 'border-slate-300 bg-white text-transparent';
                      statusTag = { text: 'Không thỏa mãn', cls: 'bg-slate-200/80 text-slate-600' };
                    }
                  } else if (isChecked) {
                    rowCls = 'border-accent bg-blue-50/70 text-slate-900';
                    boxCls = 'border-accent bg-accent text-white';
                  }

                  return (
                    <div key={item.id} className={`rounded-lg border transition-colors ${rowCls}`}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        disabled={isLocked}
                        onClick={() => handleToggleSelectCountItem(item.id)}
                        className={`flex min-h-11 w-full items-start gap-3 px-3.5 py-2.5 text-left text-sm leading-relaxed ${
                          isLocked ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${boxCls}`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        <span className="flex-1">
                          <ChemText text={item.label} />
                        </span>
                        {statusTag && (
                          <span
                            className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-semibold ${statusTag.cls}`}
                          >
                            {statusTag.text}
                          </span>
                        )}
                      </button>

                      {gradedItemDetail && (
                        <div className="border-t border-black/5 px-3.5 py-2 pl-11 text-xs leading-relaxed text-slate-700">
                          <ChemText text={gradedItemDetail.explanation} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!gradedResult && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <p className="text-xs text-slate-500">
                    Bắt buộc nhận diện chính xác từng mục (chấm đúng trọn vẹn khi chọn đủ và không
                    chọn nhầm).
                  </p>
                  <button
                    type="button"
                    disabled={
                      isLocked ||
                      !(
                        shortAnswerValue?.mode === 'select_count' &&
                        shortAnswerValue.selectedIds.length > 0
                      )
                    }
                    onClick={() => handleSubmitShort()}
                    className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Đang chấm...' : 'Kiểm tra đáp án'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Mode C: Text */}
          {question.shortAnswerConfig.mode === 'text' && (
            <form onSubmit={handleSubmitShort} className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                disabled={isLocked}
                value={shortAnswerValue?.mode === 'text' ? shortAnswerValue.value : ''}
                onChange={(e) =>
                  onChangeShortAnswerDraft?.({
                    mode: 'text',
                    value: e.target.value,
                  })
                }
                placeholder={question.shortAnswerConfig.placeholder ?? 'Nhập đáp án ngắn...'}
                aria-label="Nhập câu trả lời ngắn"
                className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent disabled:bg-slate-50"
              />
              {!gradedResult && (
                <button
                  type="submit"
                  disabled={
                    isLocked ||
                    !(shortAnswerValue?.mode === 'text' && shortAnswerValue.value.trim().length > 0)
                  }
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Đang chấm...' : 'Kiểm tra đáp án'}
                </button>
              )}
            </form>
          )}
        </div>
      )}

      {submitting && !gradedResult && question.questionType === 'mcq' && (
        <p className="mt-4 text-xs font-medium text-slate-500">Đang chấm điểm...</p>
      )}

      {/* ==================== GRADED FEEDBACK BANNER ==================== */}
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
                <ChemText
                  text={gradedResult.options[gradedResult.correctAnswer as McqOptionKey]}
                  preserveLineBreaks={false}
                />
              </span>
            ) : gradedResult.questionType === 'true_false' ? (
              <span>
                {STMT_KEYS.map(
                  (k) => `${k}) ${(gradedResult.correctAnswer as TfAnswer)[k] ? 'Đúng' : 'Sai'}`,
                ).join(' · ')}
              </span>
            ) : gradedShortCfg?.mode === 'select_count' ? (
              <span>
                {gradedShortCfg.resultFormat === 'sequence'
                  ? `Dãy thứ tự: ${gradedShortCfg.items
                      .filter((i) => i.isCorrect)
                      .map((i) => i.id)
                      .join('')}`
                  : `Có ${gradedShortCfg.items.filter((i) => i.isCorrect).length} mục thỏa mãn`}
              </span>
            ) : gradedShortCfg?.mode === 'calculation' ? (
              <span>
                {formatCalculationDisplay(gradedShortCfg.displayAnswer, gradedShortCfg.unit)}
              </span>
            ) : gradedShortCfg?.mode === 'text' ? (
              <ChemText text={gradedShortCfg.displayAnswer} preserveLineBreaks={false} />
            ) : (
              <span>{String(gradedResult.correctAnswer)}</span>
            )}
          </p>

          <div className="mt-2.5 border-t border-slate-200/80 pt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <strong className="text-slate-900">Giải thích:</strong>{' '}
            <ChemText text={gradedResult.explanation} />
            <span className="mt-1.5 block text-[11px] text-slate-500">
              Nguồn: {SOURCE_LABELS[gradedResult.source]} — {gradedResult.sourceRef} (
              {gradedResult.id})
            </span>
          </div>
        </div>
      )}
    </article>
  );
}
