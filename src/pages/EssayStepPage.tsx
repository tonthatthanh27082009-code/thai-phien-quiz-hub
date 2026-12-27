import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Dna,
  Eye,
  FlaskConical,
  Lightbulb,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  DIFFICULTY_LABELS,
  getLessonShortLabel,
  type ChemistryEssayDetail,
  type ClientEssayStep,
  type EssayStepAnswer,
  type EssayStepCheckResult,
} from '@shared/types';
import { ChemText } from '../components/ChemTextRenderer';
import { Header } from '../components/Header';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { api, ApiError } from '../lib/api';

function buildInitialDrafts(essay: ChemistryEssayDetail): Record<string, EssayStepAnswer> {
  const drafts: Record<string, EssayStepAnswer> = {};
  for (const step of essay.steps) {
    const saved = essay.stepAnswers[step.id];
    if (saved) {
      drafts[step.id] = saved;
    } else if (step.type === 'number') {
      drafts[step.id] = { type: 'number', value: '' };
    } else if (step.type === 'text') {
      drafts[step.id] = { type: 'text', value: '' };
    } else if (step.type === 'coefficients') {
      const slotCount = Math.max(1, step.equationSegments.length - 1);
      drafts[step.id] = { type: 'coefficients', values: Array.from({ length: slotCount }, () => '') };
    } else if (step.type === 'self_check') {
      drafts[step.id] = { type: 'self_check', text: '', checkedCriterionIds: [] };
    } else {
      drafts[step.id] = { type: 'multi_select', selectedIds: [] };
    }
  }
  return drafts;
}

export function EssayStepPage() {
  const { essayId } = useParams<{ essayId: string }>();

  const [essay, setEssay] = useState<ChemistryEssayDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [drafts, setDrafts] = useState<Record<string, EssayStepAnswer>>({});
  const [results, setResults] = useState<Record<string, EssayStepCheckResult>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [checkingStepId, setCheckingStepId] = useState<string | null>(null);
  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});

  const [fullSolutionMd, setFullSolutionMd] = useState<string | null>(null);
  const [revealing, setRevealing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  const loadEssay = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    setOpenHints({});
    setStepErrors({});
    setConfirmReset(false);
    try {
      const data = await api.getEssayDetail(id);
      setEssay(data.essay);
      setDrafts(buildInitialDrafts(data.essay));
      setResults(data.essay.stepResults ?? {});
      setFullSolutionMd(data.essay.fullSolutionMd);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Không thể tải bài tự luận này.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (essayId) {
      void loadEssay(essayId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [essayId, loadEssay]);

  function updateDraft(stepId: string, next: EssayStepAnswer) {
    setDrafts((prev) => ({ ...prev, [stepId]: next }));
    setStepErrors((prev) => {
      if (!prev[stepId]) return prev;
      const copy = { ...prev };
      delete copy[stepId];
      return copy;
    });
  }

  async function handleCheckStep(step: ClientEssayStep, overrideAnswer?: EssayStepAnswer) {
    if (!essay || checkingStepId) return;
    const answer = overrideAnswer ?? drafts[step.id];
    if (!answer) return;

    setCheckingStepId(step.id);
    setStepErrors((prev) => {
      const copy = { ...prev };
      delete copy[step.id];
      return copy;
    });
    try {
      const res = await api.checkEssayStep(essay.id, step.id, answer);
      setResults((prev) => ({ ...prev, [step.id]: res.result }));
      setEssay((prev) =>
        prev
          ? {
              ...prev,
              completedSteps: res.completedSteps,
              totalSteps: res.totalSteps,
              isCompleted: res.isCompleted,
              revealedSolution: step.type === 'self_check' ? true : prev.revealedSolution,
            }
          : prev,
      );
      if (step.type === 'self_check' && !fullSolutionMd) {
        try {
          const revealed = await api.revealEssaySolution(essay.id);
          setFullSolutionMd(revealed.fullSolutionMd);
        } catch {
          // Non-critical: student can still click reveal manually
        }
      }
    } catch (err) {
      setStepErrors((prev) => ({
        ...prev,
        [step.id]:
          err instanceof ApiError
            ? err.message
            : 'Vui lòng kiểm tra lại dữ liệu đã nhập trước khi chấm.',
      }));
    } finally {
      setCheckingStepId(null);
    }
  }

  async function handleRevealSolution() {
    if (!essay || revealing) return;
    setRevealing(true);
    try {
      const res = await api.revealEssaySolution(essay.id);
      setFullSolutionMd(res.fullSolutionMd);
      setEssay((prev) => (prev ? { ...prev, revealedSolution: true } : prev));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Không thể mở lời giải hoàn chỉnh.');
    } finally {
      setRevealing(false);
    }
  }

  async function handleResetProgress() {
    if (!essay || resetting) return;
    setResetting(true);
    try {
      await api.resetEssayProgress(essay.id);
      setConfirmReset(false);
      await loadEssay(essay.id);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Không thể đặt lại tiến độ bài này.');
    } finally {
      setResetting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="p-10 text-center text-sm text-slate-500">Đang tải bài tự luận...</div>
      </div>
    );
  }

  if (error || !essay) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-red-700">{error ?? 'Không tìm thấy bài tự luận.'}</p>
            <Link
              to="/essays"
              className="mt-4 inline-flex rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white"
            >
              Về danh sách Tự luận
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const stepProgressPct =
    essay.totalSteps > 0 ? Math.round((essay.completedSteps / essay.totalSteps) * 100) : 0;
  const isBiology = essay.subject === 'sinh-hoc-12';
  const SubjectIcon = isBiology ? Dna : FlaskConical;

  return (
    <div className="min-h-screen bg-slate-50 pb-14">
      <Header />

      <main className="mx-auto max-w-3xl px-3.5 py-6 sm:px-4 sm:py-8">
        {/* Top Breadcrumb & Actions */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Link
            to={`/essays?subject=${essay.subject}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Danh sách Tự luận {isBiology ? 'Sinh 12' : 'Hóa 12'}
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {confirmReset ? (
              <div className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs">
                <span className="text-amber-900">Xóa bài làm để làm lại?</span>
                <button
                  type="button"
                  disabled={resetting}
                  onClick={handleResetProgress}
                  className="rounded bg-amber-700 px-2 py-0.5 font-semibold text-white hover:bg-amber-800"
                >
                  {resetting ? '...' : 'Xác nhận'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded border border-amber-300 bg-white px-2 py-0.5 text-amber-900"
                >
                  Hủy
                </button>
              </div>
            ) : (
              (essay.completedSteps > 0 || essay.revealedSolution || Object.keys(results).length > 0) && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại bài này
                </button>
              )
            )}
          </div>
        </div>

        {/* Problem Statement Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-0.5 font-semibold text-accent">
              <SubjectIcon className="h-3.5 w-3.5" />
              {essay.examRef}
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
              {getLessonShortLabel(essay.lesson)}
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-600">
              {DIFFICULTY_LABELS[essay.difficulty]}
            </span>
            {essay.isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Đã hoàn thành
              </span>
            )}
          </div>

          <h1 className="mt-3 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
            {essay.title}
          </h1>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
              Đề bài
            </p>
            <MarkdownRenderer content={essay.problemMd} />
          </div>

          {essay.media && essay.media.length > 0 && (
            <div className="mt-4 space-y-3">
              {essay.media.map((m, idx) => (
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

          {/* Step progress summary */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Tiến độ từng bước:{' '}
              <strong className="text-slate-900">
                {essay.completedSteps}/{essay.totalSteps} bước đạt
              </strong>
            </span>
            <span className="font-semibold text-accent">{stepProgressPct}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${stepProgressPct}%` }}
            />
          </div>
        </section>

        {/* Interactive Steps */}
        <section className="mt-6 space-y-4" aria-label="Các bước hướng dẫn giải">
          {essay.steps.map((step, idx) => {
            const draft = drafts[step.id];
            const res = results[step.id];
            const hintOpen = Boolean(openHints[step.id]);
            const checking = checkingStepId === step.id;
            const stepErr = stepErrors[step.id];

            const cardBorder = res
              ? res.isCorrect
                ? 'border-emerald-300 bg-white'
                : 'border-amber-300 bg-white'
              : 'border-slate-200 bg-white';

            return (
              <article key={step.id} className={`rounded-xl border p-4 sm:p-5 ${cardBorder}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        res?.isCorrect
                          ? 'bg-emerald-600 text-white'
                          : 'bg-blue-50 text-accent ring-1 ring-blue-200'
                      }`}
                    >
                      {res?.isCorrect ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : idx + 1}
                    </span>
                    <h2 className="text-sm font-bold text-slate-900 sm:text-base">
                      <ChemText text={step.title} preserveLineBreaks={false} />
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenHints((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                    }
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      hintOpen
                        ? 'border-amber-300 bg-amber-50 text-amber-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                    {hintOpen ? 'Ẩn gợi ý' : 'Gợi ý'}
                  </button>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  <ChemText text={step.promptMd} />
                </p>

                {hintOpen && (
                  <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
                    <strong className="font-semibold">Gợi ý:</strong>{' '}
                    <ChemText text={step.formulaHint} />
                  </div>
                )}

                {/* Step Input by Type */}
                <div className="mt-3.5">
                  {step.type === 'number' && draft?.type === 'number' && (
                    <div className="space-y-2">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <div className="flex flex-1 items-center gap-2">
                          <input
                            type="text"
                            inputMode="decimal"
                            value={draft.value}
                            onChange={(e) =>
                              updateDraft(step.id, { type: 'number', value: e.target.value })
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                void handleCheckStep(step);
                              }
                            }}
                            placeholder="Nhập kết quả số (VD: 3,44)"
                            aria-label={step.title}
                            className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-accent"
                          />
                          {step.unit && (
                            <span className="shrink-0 rounded-lg border border-slate-200 bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-700 sm:text-sm">
                              {step.unit}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={checking || !draft.value.trim()}
                          onClick={() => void handleCheckStep(step)}
                          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                        >
                          <Send className="h-3.5 w-3.5" />
                          {checking ? 'Đang kiểm tra...' : 'Kiểm tra bước'}
                        </button>
                      </div>
                      {step.roundingNote && (
                        <p className="text-xs text-slate-500">{step.roundingNote}</p>
                      )}
                    </div>
                  )}

                  {step.type === 'coefficients' && draft?.type === 'coefficients' && (
                    <div className="space-y-3">
                      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                        <div className="flex flex-wrap items-center gap-y-2 text-sm font-medium text-slate-900">
                          {step.equationSegments[0] && (
                            <ChemText text={step.equationSegments[0]} preserveLineBreaks={false} />
                          )}
                          {draft.values.map((val, cIdx) => (
                            <span key={cIdx} className="inline-flex items-center gap-1.5">
                              <input
                                type="text"
                                inputMode="numeric"
                                value={val}
                                onChange={(e) => {
                                  const nextVals = [...draft.values];
                                  nextVals[cIdx] = e.target.value.replace(/[^0-9]/g, '').slice(0, 3);
                                  updateDraft(step.id, { type: 'coefficients', values: nextVals });
                                }}
                                aria-label={`Hệ số ${cIdx + 1}`}
                                placeholder="1"
                                className="h-9 w-11 rounded-md border border-slate-300 bg-white text-center font-mono text-sm font-bold text-accent focus:border-accent"
                              />
                              <span className="mr-1.5">
                                <ChemText
                                  text={step.equationSegments[cIdx + 1] ?? ''}
                                  preserveLineBreaks={false}
                                />
                              </span>
                            </span>
                          ))}
                        </div>
                        <p className="mt-2 text-[11px] text-slate-500">
                          Nhập hệ số nguyên dương cho từng chất (ô để trống mặc định là 1; chấp nhận
                          cả bội số cân bằng tương đương).
                        </p>
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={checking}
                          onClick={() => void handleCheckStep(step)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                        >
                          <Send className="h-3.5 w-3.5" />
                          {checking ? 'Đang kiểm tra...' : 'Kiểm tra cân bằng'}
                        </button>
                      </div>
                    </div>
                  )}

                  {step.type === 'text' && draft?.type === 'text' && (
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        value={draft.value}
                        onChange={(e) =>
                          updateDraft(step.id, { type: 'text', value: e.target.value })
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            void handleCheckStep(step);
                          }
                        }}
                        placeholder={step.placeholder ?? 'Nhập câu trả lời...'}
                        aria-label={step.title}
                        className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-accent"
                      />
                      <button
                        type="button"
                        disabled={checking || !draft.value.trim()}
                        onClick={() => void handleCheckStep(step)}
                        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                      >
                        <Send className="h-3.5 w-3.5" />
                        {checking ? 'Đang kiểm tra...' : 'Kiểm tra bước'}
                      </button>
                    </div>
                  )}

                  {step.type === 'multi_select' && draft?.type === 'multi_select' && (
                    <div className="space-y-2.5">
                      <div className="space-y-2">
                        {step.options.map((opt) => {
                          const isChecked = draft.selectedIds.includes(opt.id);
                          const fb = res?.optionFeedback?.find((f) => f.id === opt.id);

                          let rowCls =
                            'border-slate-200 bg-white text-slate-800 hover:border-accent/60';
                          let boxCls = 'border-slate-300 bg-white text-transparent';
                          let badge: { text: string; cls: string } | null = null;

                          if (fb) {
                            if (isChecked && fb.isCorrect) {
                              rowCls = 'border-emerald-300 bg-emerald-50/70';
                              boxCls = 'border-emerald-600 bg-emerald-600 text-white';
                              badge = { text: 'Đúng', cls: 'bg-emerald-100 text-emerald-800' };
                            } else if (isChecked && !fb.isCorrect) {
                              rowCls = 'border-red-300 bg-red-50/70';
                              boxCls = 'border-red-600 bg-red-600 text-white';
                              badge = { text: 'Chọn nhầm', cls: 'bg-red-100 text-red-800' };
                            } else if (!isChecked && fb.isCorrect) {
                              rowCls = 'border-amber-300 bg-amber-50/70';
                              boxCls = 'border-amber-500 bg-amber-100 text-amber-800';
                              badge = { text: 'Bị bỏ sót', cls: 'bg-amber-100 text-amber-900' };
                            } else {
                              rowCls = 'border-slate-200 bg-slate-50/60 text-slate-600';
                            }
                          } else if (isChecked) {
                            rowCls = 'border-accent bg-blue-50/60 text-slate-900';
                            boxCls = 'border-accent bg-accent text-white';
                          }

                          return (
                            <div key={opt.id} className={`rounded-lg border ${rowCls}`}>
                              <button
                                type="button"
                                role="checkbox"
                                aria-checked={isChecked}
                                onClick={() => {
                                  const nextIds = isChecked
                                    ? draft.selectedIds.filter((id) => id !== opt.id)
                                    : [...draft.selectedIds, opt.id];
                                  updateDraft(step.id, {
                                    type: 'multi_select',
                                    selectedIds: nextIds,
                                  });
                                }}
                                className="flex min-h-10 w-full items-start gap-3 px-3.5 py-2.5 text-left text-sm leading-relaxed"
                              >
                                <span
                                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border ${boxCls}`}
                                >
                                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                </span>
                                <span className="flex-1">
                                  <ChemText text={opt.label} />
                                </span>
                                {badge && (
                                  <span
                                    className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                                  >
                                    {badge.text}
                                  </span>
                                )}
                              </button>
                              {fb && (
                                <div className="border-t border-black/5 px-3.5 py-1.5 pl-11 text-xs text-slate-700">
                                  <ChemText text={fb.explanation} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={checking || draft.selectedIds.length === 0}
                          onClick={() => void handleCheckStep(step)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                        >
                          <Send className="h-3.5 w-3.5" />
                          {checking ? 'Đang kiểm tra...' : 'Kiểm tra bước'}
                        </button>
                      </div>
                    </div>
                  )}

                  {step.type === 'self_check' && draft?.type === 'self_check' && (
                    <div className="space-y-3">
                      <textarea
                        rows={6}
                        value={draft.text}
                        onChange={(e) =>
                          updateDraft(step.id, {
                            type: 'self_check',
                            text: e.target.value,
                            checkedCriterionIds: draft.checkedCriterionIds,
                          })
                        }
                        placeholder={
                          step.placeholder ??
                          'Nhập câu trả lời tự luận của bạn (ít nhất 5 kí tự) rồi nhấn Đối chiếu đáp án & thang điểm...'
                        }
                        aria-label={step.title}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 focus:border-accent"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-slate-500">
                          Hệ thống không chấm sai theo từng chữ — bài làm của bạn sẽ được lưu và mở
                          thang điểm tự đối chiếu ngay sau khi nộp.
                        </span>
                        <button
                          type="button"
                          disabled={checking || draft.text.trim().length < 5}
                          onClick={() => void handleCheckStep(step)}
                          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                        >
                          <Send className="h-3.5 w-3.5" />
                          {checking
                            ? 'Đang lưu...'
                            : res
                              ? 'Lưu lại bài làm & tự chấm'
                              : 'Đối chiếu đáp án & thang điểm'}
                        </button>
                      </div>

                      {res?.rubric && res.rubric.length > 0 && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-xs font-bold uppercase tracking-wide text-emerald-900 sm:text-sm">
                              Thang điểm tự đánh giá (tích vào các ý bạn đã nêu đúng)
                            </h3>
                            <span className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                              Tự chấm: {res.selfScore ?? 0} / {res.maxSelfScore ?? 0} điểm
                            </span>
                          </div>
                          <div className="mt-3 space-y-2">
                            {res.rubric.map((crit) => {
                              const checked = draft.checkedCriterionIds.includes(crit.id);
                              return (
                                <button
                                  key={crit.id}
                                  type="button"
                                  role="checkbox"
                                  aria-checked={checked}
                                  disabled={checking}
                                  onClick={() => {
                                    const nextIds = checked
                                      ? draft.checkedCriterionIds.filter((cid) => cid !== crit.id)
                                      : [...draft.checkedCriterionIds, crit.id];
                                    const nextAnswer: EssayStepAnswer = {
                                      type: 'self_check',
                                      text: draft.text,
                                      checkedCriterionIds: nextIds,
                                    };
                                    updateDraft(step.id, nextAnswer);
                                    void handleCheckStep(step, nextAnswer);
                                  }}
                                  className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition sm:text-sm ${
                                    checked
                                      ? 'border-emerald-400 bg-white text-slate-900'
                                      : 'border-emerald-200/80 bg-white/70 text-slate-700 hover:bg-white'
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                      checked
                                        ? 'border-emerald-600 bg-emerald-600 text-white'
                                        : 'border-slate-300 bg-white text-transparent'
                                    }`}
                                  >
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                  </span>
                                  <span className="flex-1">
                                    <ChemText text={crit.label} />
                                  </span>
                                  <span className="shrink-0 rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                                    +{crit.points}đ
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {stepErr && (
                  <p className="mt-2.5 text-xs font-medium text-red-700">{stepErr}</p>
                )}

                {/* Per-Step Result */}
                {res && (
                  <div
                    role="status"
                    className={`mt-3.5 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                      res.isCorrect
                        ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
                        : 'border-red-200 bg-red-50/80 text-red-950'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      {res.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                          <span>
                            {step.type === 'self_check'
                              ? 'Đã lưu bài làm tự luận! Hãy đối chiếu với đáp án chi tiết bên dưới.'
                              : 'Chính xác!'}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 shrink-0 text-red-700" />
                          <span>Chưa chính xác — bạn có thể xem giải thích rồi thử lại!</span>
                        </>
                      )}
                    </div>
                    <p className="mt-1 font-medium text-slate-900">
                      Đáp án tham chiếu:{' '}
                      <ChemText text={res.displayAnswer} preserveLineBreaks={false} />
                    </p>
                    <p className="mt-1 text-slate-700">
                      <ChemText text={res.explanationMd} />
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </section>

        {/* Full Solution Card (Hidden by default) */}
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <BookOpen className="h-4 w-4 text-accent" />
                Lời giải hoàn chỉnh & lỗi thường gặp
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {fullSolutionMd
                  ? 'Đối chiếu cách trình bày tự luận chuẩn và ghi nhớ các lỗi hay mất điểm.'
                  : 'Lời giải được ẩn mặc định để bạn tự tư duy từng bước trước khi xem.'}
              </p>
            </div>

            {!fullSolutionMd && (
              <button
                type="button"
                disabled={revealing}
                onClick={handleRevealSolution}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-accent bg-blue-50 px-4 py-2 text-xs font-semibold text-accent hover:bg-blue-100/70 sm:text-sm"
              >
                <Eye className="h-4 w-4" />
                {revealing ? 'Đang mở...' : 'Xem lời giải hoàn chỉnh'}
              </button>
            )}
          </div>

          {fullSolutionMd && (
            <div className="mt-4 border-t border-slate-200 pt-4">
              <MarkdownRenderer content={fullSolutionMd} />
            </div>
          )}
        </section>

        {/* Prev / Next Essay Navigation */}
        <nav
          aria-label="Chuyển bài tự luận"
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          {essay.prevEssay ? (
            <Link
              to={`/essays/${essay.prevEssay.id}`}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-xs font-semibold text-slate-700 hover:border-accent hover:text-accent sm:max-w-[48%] sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="truncate">Bài trước: {essay.prevEssay.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {essay.nextEssay && (
            <Link
              to={`/essays/${essay.nextEssay.id}`}
              className="flex items-center justify-end gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-right text-xs font-semibold text-slate-700 hover:border-accent hover:text-accent sm:max-w-[48%] sm:text-sm"
            >
              <span className="truncate">Bài tiếp theo: {essay.nextEssay.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
