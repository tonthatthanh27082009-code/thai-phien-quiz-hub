import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Layers,
  ListChecks,
  RotateCcw,
  Send,
  Shuffle,
  Sparkles,
  Table2,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HISTORY_DISTRACTOR_LABELS,
  type ClientHistoryRecallGroup,
  type HistoryQuestionNumber,
  type HistoryRecallGradeResponse,
  type HistoryRecallGroupGradeResult,
  type HistoryRecallMistakeSummary,
  type HistoryRecallMode,
  type StudentHistoryEssayStudy,
} from '@shared/types';
import { Header } from '../components/Header';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { useSession } from '../context/SessionContext';
import { api, ApiError } from '../lib/api';
import { formatScore } from '../lib/format';

type MainSectionTab = 'detailed' | 'concise' | 'recall';

function OptionFeedbackCard({
  fb,
}: {
  fb: HistoryRecallGroupGradeResult['optionFeedback'][number];
}) {
  let rowCls = 'border-slate-200 bg-slate-50/70 text-slate-700';
  let badgeText = 'Đã loại trừ đúng';
  let badgeCls = 'bg-slate-200 text-slate-700';
  let boxCls = 'border-slate-300 bg-white text-transparent';

  if (fb.status === 'correct_picked') {
    rowCls = 'border-emerald-300 bg-emerald-50/80 text-emerald-950';
    badgeText = 'Chọn đúng';
    badgeCls = 'bg-emerald-100 text-emerald-800';
    boxCls = 'border-emerald-600 bg-emerald-600 text-white';
  } else if (fb.status === 'missed_correct') {
    rowCls = 'border-amber-300 bg-amber-50/80 text-amber-950';
    badgeText = 'Bị bỏ sót (Ý đúng)';
    badgeCls = 'bg-amber-100 text-amber-900';
    boxCls = 'border-amber-500 bg-amber-100 text-amber-800';
  } else if (fb.status === 'wrong_picked') {
    rowCls = 'border-red-300 bg-red-50/80 text-red-950';
    badgeText = 'Chọn nhầm (Ý nhiễu)';
    badgeCls = 'bg-red-100 text-red-800';
    boxCls = 'border-red-600 bg-red-600 text-white';
  }

  return (
    <div className={`rounded-lg border p-3 text-sm ${rowCls}`}>
      <div className="flex items-start gap-2.5">
        <span
          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border ${boxCls}`}
        >
          {fb.selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-medium leading-relaxed">{fb.text}</span>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${badgeCls}`}>
                {badgeText}
              </span>
              {fb.sourcePointCode && (
                <span className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200">
                  {fb.sourcePointCode}
                </span>
              )}
              {!fb.isCorrect && fb.distractorType && (
                <span className="rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">
                  {HISTORY_DISTRACTOR_LABELS[fb.distractorType]}
                </span>
              )}
            </div>
          </div>
          <p className="mt-1.5 border-t border-black/5 pt-1.5 text-xs leading-relaxed text-slate-700">
            {fb.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}

function formatQuestionScope(essays: StudentHistoryEssayStudy[]): string {
  const nums = essays.map((e) => e.questionNumber);
  if (nums.length === 0) return 'Câu 2, Câu 3 & Câu 4';
  if (nums.length === 1) return `Câu ${nums[0]}`;
  const head = nums.slice(0, -1).map((n) => `Câu ${n}`).join(', ');
  return `${head} & Câu ${nums[nums.length - 1]}`;
}

function ComparisonTable({
  rows,
  checkedCodes,
  onToggleCode,
}: {
  rows: StudentHistoryEssayStudy['comparisonRows'];
  checkedCodes: string[];
  onToggleCode: (code: string) => void;
}) {
  const checkedSet = new Set(checkedCodes);
  return (
    <div>
      {/* Mobile stacked cards (< md): zero clipping, 100% readable vertically */}
      <div className="space-y-2.5 md:hidden">
        {rows.map((r) => {
          const isChecked = checkedSet.has(r.code);
          return (
            <div
              key={r.code}
              className={`rounded-xl border p-3.5 text-xs transition ${
                isChecked
                  ? 'border-emerald-300 bg-emerald-50/60'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    aria-label={`Tự đối chiếu ý ${r.code}`}
                    onClick={() => onToggleCode(r.code)}
                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition ${
                      isChecked
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </button>
                  <span className="font-mono font-bold text-accent">{r.code}</span>
                </div>
                <span className="rounded bg-white px-2 py-0.5 font-medium text-slate-600 ring-1 ring-slate-200">
                  {r.section}
                </span>
              </div>
              <div className="mt-2.5 space-y-2">
                <div>
                  <p className="font-semibold text-slate-500">Nội dung gốc (từ cô)</p>
                  <p className="mt-0.5 leading-relaxed text-slate-900">{r.sourcePoint}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-500">Trong bản chi tiết</p>
                  <p className="mt-0.5 leading-relaxed text-slate-700">{r.detailedSummary}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-500">Trong bản rút gọn</p>
                  <p className="mt-0.5 leading-relaxed text-slate-700">{r.conciseSummary}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tablet & Desktop 6-column table (>= md) with interactive self-check column */}
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
              <th className="w-16 px-3 py-2.5 text-center font-semibold">Đã nhớ</th>
              <th className="w-24 px-3 py-2.5 font-semibold">Mã ý</th>
              <th className="w-40 px-3 py-2.5 font-semibold">Mục</th>
              <th className="px-3 py-2.5 font-semibold">Nội dung gốc (từ cô)</th>
              <th className="px-3 py-2.5 font-semibold">Trong bản chi tiết</th>
              <th className="px-3 py-2.5 font-semibold">Trong bản rút gọn</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => {
              const isChecked = checkedSet.has(r.code);
              return (
                <tr
                  key={r.code}
                  className={isChecked ? 'bg-emerald-50/50 hover:bg-emerald-50/80' : 'hover:bg-slate-50/70'}
                >
                  <td className="px-3 py-2.5 text-center align-top">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      aria-label={`Tự đối chiếu ý ${r.code}`}
                      onClick={() => onToggleCode(r.code)}
                      className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded border transition ${
                        isChecked
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-transparent hover:border-emerald-500'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </button>
                  </td>
                  <td className="px-3 py-2.5 align-top font-mono text-xs font-bold text-accent">
                    {r.code}
                  </td>
                  <td className="px-3 py-2.5 align-top text-xs font-medium text-slate-600">
                    {r.section}
                  </td>
                  <td className="px-3 py-2.5 align-top text-slate-800">{r.sourcePoint}</td>
                  <td className="px-3 py-2.5 align-top text-slate-700">{r.detailedSummary}</td>
                  <td className="px-3 py-2.5 align-top text-slate-700">{r.conciseSummary}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function HistoryEssaysPage() {
  const navigate = useNavigate();
  const { refreshSession } = useSession();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [essays, setEssays] = useState<StudentHistoryEssayStudy[]>([]);
  const [mistakeSummary, setMistakeSummary] = useState<HistoryRecallMistakeSummary | null>(null);

  // Top-level strictly separated tabs (Detailed / Concise / Recall)
  const [activeTab, setActiveTab] = useState<MainSectionTab>('detailed');
  const [selectedQuestionNum, setSelectedQuestionNum] = useState<HistoryQuestionNumber>(2);
  const [showComparison, setShowComparison] = useState(true);
  const [selfCheckedByEssay, setSelfCheckedByEssay] = useState<Record<string, string[]>>({});

  // Recall Practice state
  const [recallMode, setRecallMode] = useState<HistoryRecallMode>('single_question');
  const [singleQuestionNum, setSingleQuestionNum] = useState<HistoryQuestionNumber>(2);
  const [useEquivalentWording, setUseEquivalentWording] = useState(false);
  const [practiceGroups, setPracticeGroups] = useState<ClientHistoryRecallGroup[]>([]);
  const [loadingPractice, setLoadingPractice] = useState(false);
  const [practiceError, setPracticeError] = useState<string | null>(null);

  // Selection drafts keyed by groupId
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);

  // Grading results:
  // - single_question: per-group instant results keyed by groupId
  const [singleResults, setSingleResults] = useState<Record<string, HistoryRecallGroupGradeResult>>(
    {},
  );
  // - mixed_exam & mistake_review: whole-round summary result
  const [roundResult, setRoundResult] = useState<HistoryRecallGradeResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmResetMistakes, setConfirmResetMistakes] = useState(false);
  const [resettingMistakes, setResettingMistakes] = useState(false);
  const loadedPracticeKeyRef = useRef<string | null>(null);
  const loadingStudyRef = useRef(false);
  const loadingPracticeRef = useRef(false);

  const loadStudy = useCallback(async () => {
    if (loadingStudyRef.current) return;
    loadingStudyRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const data = await api.getHistoryEssayStudy();
      setEssays(data.essays);
      setMistakeSummary(data.mistakeSummary);
      if (data.essays.length > 0) {
        setSelectedQuestionNum((prev) =>
          data.essays.some((e) => e.questionNumber === prev) ? prev : data.essays[0].questionNumber,
        );
        setSingleQuestionNum((prev) => {
          if (data.essays.some((e) => e.questionNumber === prev && e.recallEnabled)) return prev;
          const firstRecall = data.essays.find((e) => e.recallEnabled);
          return firstRecall ? firstRecall.questionNumber : prev;
        });
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        await refreshSession();
        navigate('/access', { replace: true });
      } else {
        setError(err instanceof ApiError ? err.message : 'Không thể tải nội dung tự luận Lịch sử 12.');
      }
    } finally {
      loadingStudyRef.current = false;
      setLoading(false);
    }
  }, [navigate, refreshSession]);

  useEffect(() => {
    void loadStudy();
  }, [loadStudy]);

  const loadPracticeRound = useCallback(
    async (mode: HistoryRecallMode, qNum?: HistoryQuestionNumber, rephrased = false) => {
      if (loadingPracticeRef.current) return;
      loadingPracticeRef.current = true;
      const effectiveRephrased = mode === 'mistake_review' ? true : rephrased;
      const roundKey = `${mode}:${mode === 'single_question' ? (qNum ?? 2) : 'all'}:${effectiveRephrased ? 'rephrased' : 'original'}`;
      setLoadingPractice(true);
      setPracticeError(null);
      setRoundResult(null);
      setSingleResults({});
      setSelections({});
      setActiveGroupIdx(0);
      try {
        const data = await api.getHistoryRecallPractice(
          mode,
          mode === 'single_question' ? qNum : undefined,
          mode === 'mistake_review' ? undefined : rephrased,
        );
        loadedPracticeKeyRef.current = roundKey;
        setPracticeGroups(data.groups);
        setMistakeSummary(data.mistakeSummary);
      } catch (err) {
        loadedPracticeKeyRef.current = null;
        if (err instanceof ApiError && err.status === 401) {
          await refreshSession();
          navigate('/access', { replace: true });
        } else {
          setPracticeError(
            err instanceof ApiError ? err.message : 'Không tải được bộ luyện nhớ tự luận.',
          );
        }
      } finally {
        loadingPracticeRef.current = false;
        setLoadingPractice(false);
      }
    },
    [navigate, refreshSession],
  );

  const hasRecallEnabled = essays.some((e) => e.recallEnabled);

  useEffect(() => {
    if (activeTab !== 'recall' || !hasRecallEnabled || loadingPracticeRef.current) return;
    const effectiveRephrased = recallMode === 'mistake_review' ? true : useEquivalentWording;
    const targetKey = `${recallMode}:${recallMode === 'single_question' ? singleQuestionNum : 'all'}:${effectiveRephrased ? 'rephrased' : 'original'}`;
    if (loadedPracticeKeyRef.current === targetKey) return;
    void loadPracticeRound(recallMode, singleQuestionNum, useEquivalentWording);
  }, [
    activeTab,
    hasRecallEnabled,
    loadPracticeRound,
    recallMode,
    singleQuestionNum,
    useEquivalentWording,
  ]);

  function toggleOption(groupId: string, optionId: string) {
    setSelections((prev) => {
      const current = prev[groupId] ?? [];
      const exists = current.includes(optionId);
      const next = exists ? current.filter((id) => id !== optionId) : [...current, optionId];
      return { ...prev, [groupId]: next };
    });
  }

  function toggleSelfCheckCode(essayId: string, code: string) {
    setSelfCheckedByEssay((prev) => {
      const current = prev[essayId] ?? [];
      const next = current.includes(code)
        ? current.filter((c) => c !== code)
        : [...current, code];
      return { ...prev, [essayId]: next };
    });
  }

  async function handleSubmitSingleGroup(group: ClientHistoryRecallGroup) {
    if (submitting) return;
    setSubmitting(true);
    setPracticeError(null);
    try {
      const res = await api.gradeHistoryRecall(
        'single_question',
        [
          {
            essayId: group.essayId,
            groupId: group.groupId,
            selectedIds: selections[group.groupId] ?? [],
          },
        ],
        group.isRephrased,
      );
      if (res.results[0]) {
        setSingleResults((prev) => ({ ...prev, [group.groupId]: res.results[0] }));
      }
      setMistakeSummary(res.mistakeSummary);
    } catch (err) {
      setPracticeError(err instanceof ApiError ? err.message : 'Không thể chấm bài.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSubmitFullRound() {
    if (submitting || practiceGroups.length === 0) return;
    setSubmitting(true);
    setPracticeError(null);
    try {
      const submissions = practiceGroups.map((g) => ({
        essayId: g.essayId,
        groupId: g.groupId,
        selectedIds: selections[g.groupId] ?? [],
      }));
      const res = await api.gradeHistoryRecall(
        recallMode,
        submissions,
        recallMode === 'mistake_review' ? true : useEquivalentWording,
      );
      setRoundResult(res);
      setMistakeSummary(res.mistakeSummary);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setPracticeError(err instanceof ApiError ? err.message : 'Không thể chấm bài kiểm tra.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResetMistakes() {
    if (resettingMistakes) return;
    setResettingMistakes(true);
    setPracticeError(null);
    try {
      const res = await api.resetHistoryRecallMistakes();
      setMistakeSummary(res.mistakeSummary);
      setConfirmResetMistakes(false);
      if (recallMode === 'mistake_review') {
        loadedPracticeKeyRef.current = null;
        setPracticeGroups([]);
        setRoundResult(null);
      }
    } catch (err) {
      setPracticeError(err instanceof ApiError ? err.message : 'Không thể đặt lại lịch sử ý sai.');
    } finally {
      setResettingMistakes(false);
    }
  }

  const activeEssay =
    essays.find((e) => e.questionNumber === selectedQuestionNum) ?? essays[0] ?? null;
  const questionScopeLabel = formatQuestionScope(essays);
  const activeCheckedCodes = activeEssay ? (selfCheckedByEssay[activeEssay.id] ?? []) : [];
  const recallEnabledEssays = essays.filter((e) => e.recallEnabled);
  const currentSingleGroup = practiceGroups[activeGroupIdx] ?? null;
  const currentSingleResult = currentSingleGroup
    ? (singleResults[currentSingleGroup.groupId] ?? null)
    : null;
  const selectedGroupCount = practiceGroups.filter(
    (g) => (selections[g.groupId]?.length ?? 0) > 0,
  ).length;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại trang chủ
          </Link>
          <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-accent">
            Lịch sử 12 · Tự luận {questionScopeLabel}
          </span>
        </div>

        {/* Hero */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                TỰ LUẬN LỊCH SỬ 12 – {questionScopeLabel.toUpperCase()}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Ôn tập đúng chuẩn phần nội dung của cô giáo với 3 mục tách biệt: bản chi tiết để hiểu
                sâu, bản rút gọn để nhớ nhanh và chế độ <strong>Luyện nhớ tự luận</strong> chọn ý
                chống học vẹt.
              </p>
            </div>
            {mistakeSummary && mistakeSummary.totalGroupCount > 0 && (
              <div className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs">
                <p className="text-slate-500">Tiến độ Luyện nhớ</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">
                  {mistakeSummary.completedGroupCount}/{mistakeSummary.totalGroupCount} nhóm đạt
                  trọn vẹn
                </p>
                {mistakeSummary.activeReviewCount > 0 && (
                  <p className="mt-0.5 font-medium text-amber-700">
                    {mistakeSummary.activeReviewCount} ý cần ôn lại
                  </p>
                )}
              </div>
            )}
          </div>

          {/* 3 strictly separate main sections */}
          <div
            className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3"
            role="tablist"
            aria-label="Ba mục Tự luận Lịch sử 12"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'detailed'}
              onClick={() => setActiveTab('detailed')}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === 'detailed'
                  ? 'border-accent bg-accent text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              1. Tự luận chi tiết
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'concise'}
              onClick={() => setActiveTab('concise')}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === 'concise'
                  ? 'border-accent bg-accent text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileText className="h-4 w-4 shrink-0" />
              2. Tự luận rút gọn
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'recall'}
              onClick={() => setActiveTab('recall')}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === 'recall'
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100/70'
              }`}
            >
              <Brain className="h-4 w-4 shrink-0" />
              3. Luyện nhớ tự luận
              {mistakeSummary && mistakeSummary.activeReviewCount > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                    activeTab === 'recall'
                      ? 'bg-white text-emerald-800'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {mistakeSummary.activeReviewCount}
                </span>
              )}
            </button>
          </div>
        </section>

        {loading ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Đang tải nội dung tự luận Lịch sử 12...
          </div>
        ) : error && essays.length === 0 ? (
          <section
            role="alert"
            className="mt-6 rounded-xl border border-red-200 bg-red-50/80 p-6 text-center"
          >
            <AlertCircle className="mx-auto h-8 w-8 text-red-600" />
            <h2 className="mt-2 text-base font-bold text-red-900">
              Không thể tải dữ liệu Tự luận Lịch sử 12
            </h2>
            <p className="mx-auto mt-1 max-w-lg text-sm text-red-700">{error}</p>
            <button
              type="button"
              disabled={loading}
              onClick={() => void loadStudy()}
              className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-50 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Thử tải lại
            </button>
          </section>
        ) : essays.length === 0 ? (
          <section className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-6 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-amber-600" />
            <h2 className="mt-2 text-base font-bold text-slate-900">
              Nội dung đang chờ quản trị viên kiểm duyệt và xuất bản
            </h2>
            <p className="mx-auto mt-1 max-w-lg text-sm text-slate-600">
              Phần Tự luận Lịch sử 12 (Câu 2, Câu 3 và Câu 4) được lưu ở trạng thái bản nháp để giáo
              viên / quản trị viên rà soát đầy đủ trước khi mở công khai cho học sinh.
            </p>
          </section>
        ) : (
          <>
            {error && (
              <div
                role="alert"
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => void loadStudy()}
                  className="rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  Thử lại
                </button>
              </div>
            )}
            {/* ==================== TAB 1 & TAB 2: STUDY CONTENT (NO PRACTICE MIXED IN) ==================== */}
            {(activeTab === 'detailed' || activeTab === 'concise') && activeEssay && (
              <div className="mt-6 space-y-5">
                {/* Question Switcher: Câu 2 / Câu 3 / Câu 4 */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">Chọn câu hỏi:</span>
                    {essays.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedQuestionNum(item.questionNumber)}
                        className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold sm:text-sm ${
                          selectedQuestionNum === item.questionNumber
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Câu {item.questionNumber}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-slate-500">
                    {activeTab === 'detailed'
                      ? 'Phiên bản chi tiết: câu văn hoàn chỉnh, giữ đủ 100% luận điểm gốc'
                      : 'Phiên bản rút gọn: gạch đầu dòng & từ khóa, giữ đủ 100% luận điểm gốc'}
                  </span>
                </div>

                {/* Main Essay Study Card */}
                <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-blue-50 px-2.5 py-0.5 font-semibold text-accent">
                      {activeEssay.examRef}
                    </span>
                    <span className="rounded bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                      {activeEssay.comparisonRows.length} luận điểm gốc
                    </span>
                    <span
                      className={`rounded px-2.5 py-0.5 font-semibold ${
                        activeTab === 'detailed'
                          ? 'bg-indigo-50 text-indigo-800'
                          : 'bg-emerald-50 text-emerald-800'
                      }`}
                    >
                      {activeTab === 'detailed' ? 'Bản tự luận chi tiết' : 'Bản tự luận rút gọn'}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                    {activeEssay.title}
                  </h2>

                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <MarkdownRenderer
                      content={
                        activeTab === 'detailed' ? activeEssay.detailedMd : activeEssay.conciseMd
                      }
                    />
                  </div>
                </article>

                {/* Mandatory 1-to-1 Comparison & Self-Check Table */}
                <section className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Table2 className="h-4 w-4 text-accent" />
                      <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                        Tiêu chí tự đối chiếu &amp; Bảng so sánh ({activeEssay.comparisonRows.length}/
                        {activeEssay.comparisonRows.length} ý gốc)
                      </h3>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                        Đã tự kiểm tra: {activeCheckedCodes.length}/{activeEssay.comparisonRows.length} ý
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {activeCheckedCodes.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setSelfCheckedByEssay((prev) => ({ ...prev, [activeEssay.id]: [] }))
                          }
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                        >
                          Đặt lại dấu tích
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowComparison((v) => !v)}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        {showComparison ? 'Thu gọn bảng đối chiếu' : 'Mở bảng đối chiếu'}
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Đánh dấu từng ý khi tự nhẩm hoặc tự viết lại theo đúng nghĩa cốt lõi (không bắt
                    buộc thuộc từng chữ). Mọi luận điểm gốc từ cô đều có ánh xạ 1–1 ở cả bản chi
                    tiết và bản rút gọn.
                  </p>
                  {showComparison && (
                    <div className="mt-3">
                      <ComparisonTable
                        rows={activeEssay.comparisonRows}
                        checkedCodes={activeCheckedCodes}
                        onToggleCode={(code) => toggleSelfCheckCode(activeEssay.id, code)}
                      />
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* ==================== TAB 3: LUYỆN NHỚ TỰ LUẬN (3 MODES) ==================== */}
            {activeTab === 'recall' && (
              <div className="mt-6 space-y-5">
                {recallEnabledEssays.length === 0 ? (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center text-sm text-amber-900">
                    Chế độ Luyện nhớ tự luận hiện đang được quản trị viên tạm tắt. Bạn vẫn có thể ôn
                    tập ở mục <strong>Tự luận chi tiết</strong> và <strong>Tự luận rút gọn</strong>.
                  </div>
                ) : (
                  <>
                    {/* 3 Sub-Mode Picker */}
                    <section className="rounded-xl border border-slate-200 bg-white p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Chọn chế độ luyện nhớ
                      </p>
                      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                        <button
                          type="button"
                          disabled={loadingPractice}
                          onClick={() => setRecallMode('single_question')}
                          className={`rounded-xl border p-3.5 text-left transition disabled:opacity-60 ${
                            recallMode === 'single_question'
                              ? 'border-accent bg-blue-50/70 text-slate-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-bold text-sm">
                            <ListChecks className="h-4 w-4 text-accent" />
                            Chế độ 1 – Luyện từng câu
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            Chọn {questionScopeLabel}, luyện từng nhóm ý, xem giải thích ngay và làm
                            lại với thứ tự trộn mới.
                          </p>
                        </button>

                        <button
                          type="button"
                          disabled={loadingPractice}
                          onClick={() => setRecallMode('mixed_exam')}
                          className={`rounded-xl border p-3.5 text-left transition disabled:opacity-60 ${
                            recallMode === 'mixed_exam'
                              ? 'border-accent bg-blue-50/70 text-slate-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-bold text-sm">
                            <Shuffle className="h-4 w-4 text-accent" />
                            Chế độ 2 – Kiểm tra tổng hợp
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            Trộn ngẫu nhiên {questionScopeLabel}, ẩn toàn bộ đáp án cho đến khi nộp
                            toàn bài.
                          </p>
                        </button>

                        <button
                          type="button"
                          disabled={loadingPractice}
                          onClick={() => setRecallMode('mistake_review')}
                          className={`rounded-xl border p-3.5 text-left transition disabled:opacity-60 ${
                            recallMode === 'mistake_review'
                              ? 'border-amber-500 bg-amber-50/80 text-slate-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-2 font-bold text-sm">
                              <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
                              Chế độ 3 – Ôn tập ý sai
                            </span>
                            {mistakeSummary && mistakeSummary.activeReviewCount > 0 && (
                              <span className="shrink-0 whitespace-nowrap rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                                {mistakeSummary.activeReviewCount} ý
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            Luyện lại các ý hay bỏ sót hoặc chọn nhầm bằng cách diễn đạt mới, giữ
                            nguyên kiến thức.
                          </p>
                        </button>
                      </div>

                      {/* Transparent scoring rule note + equivalent-meaning toggle */}
                      <div className="mt-3 flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                        <div>
                          <strong className="text-slate-800">Quy tắc chấm điểm minh bạch:</strong> Tối
                          đa <strong>10 điểm/nhóm</strong>. Chọn đúng mỗi ý cộng{' '}
                          <code className="rounded bg-white px-1 py-0.5">+10/C</code> điểm; bỏ sót ý
                          đúng không đạt điểm tối đa; chọn nhầm mỗi ý nhiễu trừ{' '}
                          <code className="rounded bg-white px-1 py-0.5">−10/min(C, D)</code> điểm
                          (chọn tất cả các ý sẽ nhận <strong>0 điểm</strong>; điểm tối thiểu luôn bằng{' '}
                          <strong>0</strong>). Số ý đúng &amp; ý nhiễu thay đổi theo từng nhóm.
                        </div>
                        {recallMode !== 'mistake_review' && (
                          <label className="inline-flex cursor-pointer items-center gap-2 border-t border-slate-200/80 pt-2 text-slate-700">
                            <input
                              type="checkbox"
                              disabled={loadingPractice}
                              checked={useEquivalentWording}
                              onChange={(e) => setUseEquivalentWording(e.target.checked)}
                              className="h-4 w-4 rounded border-slate-300 text-accent focus:ring-accent"
                            />
                            <span>
                              <strong>Diễn đạt tương đương về nghĩa</strong> — luyện nhận diện ý đúng
                              theo cách diễn đạt mới (chấp nhận tương đương nghĩa, không bắt buộc học
                              thuộc từng chữ).
                            </span>
                          </label>
                        )}
                      </div>
                    </section>

                    {practiceError && (
                      <div
                        role="alert"
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                      >
                        <span>{practiceError}</span>
                        {practiceGroups.length === 0 ? (
                          <button
                            type="button"
                            disabled={loadingPractice}
                            onClick={() =>
                              void loadPracticeRound(
                                recallMode,
                                singleQuestionNum,
                                useEquivalentWording,
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Thử lại
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPracticeError(null)}
                            className="rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                          >
                            Đóng thông báo
                          </button>
                        )}
                      </div>
                    )}

                    {/* ---- MODE 1: SINGLE QUESTION ---- */}
                    {recallMode === 'single_question' && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-slate-500">
                              Chọn câu luyện:
                            </span>
                            {recallEnabledEssays.map((e) => (
                              <button
                                key={e.id}
                                type="button"
                                disabled={loadingPractice}
                                onClick={() => setSingleQuestionNum(e.questionNumber)}
                                className={`min-h-10 rounded-lg px-3.5 py-1.5 text-xs font-semibold disabled:opacity-50 sm:text-sm ${
                                  singleQuestionNum === e.questionNumber
                                    ? 'bg-slate-900 text-white'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                              >
                                Câu {e.questionNumber} ({e.recallGroupCount} nhóm ý)
                              </button>
                            ))}
                          </div>
                          <button
                            type="button"
                            disabled={loadingPractice}
                            onClick={() =>
                              void loadPracticeRound(
                                'single_question',
                                singleQuestionNum,
                                useEquivalentWording,
                              )
                            }
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Làm lại (trộn mới)
                          </button>
                        </div>

                        {loadingPractice ? (
                          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                            Đang trộn ngẫu nhiên các ý luyện tập...
                          </div>
                        ) : currentSingleGroup ? (
                          <>
                            {/* Group selector pills + progress */}
                            <div className="rounded-xl border border-slate-200 bg-white p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                                <span>
                                  Nhóm ý{' '}
                                  <strong className="text-slate-900">
                                    {activeGroupIdx + 1}/{practiceGroups.length}
                                  </strong>{' '}
                                  · Đã chấm:{' '}
                                  <strong>
                                    {Object.keys(singleResults).length}/{practiceGroups.length}
                                  </strong>
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {practiceGroups.map((g, idx) => {
                                    const res = singleResults[g.groupId];
                                    const active = idx === activeGroupIdx;
                                    return (
                                      <button
                                        key={g.groupId}
                                        type="button"
                                        onClick={() => setActiveGroupIdx(idx)}
                                        className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                                          active
                                            ? 'border-accent bg-accent text-white'
                                            : res?.isPerfect
                                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                              : res
                                                ? 'border-amber-300 bg-amber-50 text-amber-900'
                                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                        }`}
                                      >
                                        Nhóm {idx + 1}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            {/* Active Group Practice Card */}
                            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="rounded bg-blue-50 px-2.5 py-0.5 font-semibold text-accent">
                                  {currentSingleGroup.sectionLabel}
                                </span>
                                <span className="rounded bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700">
                                  Đã chọn: {selections[currentSingleGroup.groupId]?.length ?? 0}/
                                  {currentSingleGroup.options.length} ý
                                </span>
                              </div>

                              <h3 className="mt-2.5 text-base font-bold text-slate-900 sm:text-lg">
                                {currentSingleGroup.title}
                              </h3>
                              <p className="mt-1 text-sm text-slate-700">
                                {currentSingleGroup.prompt}
                              </p>

                              {!currentSingleResult ? (
                                <>
                                  <div
                                    className="mt-4 space-y-2.5"
                                    role="group"
                                    aria-label={currentSingleGroup.title}
                                  >
                                    {currentSingleGroup.options.map((opt) => {
                                      const checked = (
                                        selections[currentSingleGroup.groupId] ?? []
                                      ).includes(opt.id);
                                      return (
                                        <button
                                          key={opt.id}
                                          type="button"
                                          role="checkbox"
                                          aria-checked={checked}
                                          onClick={() =>
                                            toggleOption(currentSingleGroup.groupId, opt.id)
                                          }
                                          className={`flex min-h-12 w-full items-start gap-3 rounded-lg border px-3.5 py-3 text-left text-sm leading-relaxed transition ${
                                            checked
                                              ? 'border-accent bg-blue-50/70 text-slate-900'
                                              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                                          }`}
                                        >
                                          <span
                                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                              checked
                                                ? 'border-accent bg-accent text-white'
                                                : 'border-slate-300 bg-white text-transparent'
                                            }`}
                                          >
                                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                          </span>
                                          <span className="flex-1">{opt.text}</span>
                                        </button>
                                      );
                                    })}
                                  </div>

                                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                                    <button
                                      type="button"
                                      disabled={
                                        (selections[currentSingleGroup.groupId]?.length ?? 0) === 0
                                      }
                                      onClick={() =>
                                        setSelections((prev) => ({
                                          ...prev,
                                          [currentSingleGroup.groupId]: [],
                                        }))
                                      }
                                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                                    >
                                      Bỏ chọn tất cả
                                    </button>
                                    <button
                                      type="button"
                                      disabled={submitting}
                                      onClick={() => void handleSubmitSingleGroup(currentSingleGroup)}
                                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                                    >
                                      <Send className="h-4 w-4" />
                                      {submitting ? 'Đang chấm...' : 'Nộp câu trả lời'}
                                    </button>
                                  </div>
                                </>
                              ) : (
                                <div className="mt-4 space-y-4">
                                  {/* Result Banner */}
                                  <div
                                    role="status"
                                    className={`rounded-xl border p-4 ${
                                      currentSingleResult.isPerfect
                                        ? 'border-emerald-300 bg-emerald-50/80'
                                        : 'border-amber-300 bg-amber-50/80'
                                    }`}
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <div className="flex items-center gap-2">
                                        {currentSingleResult.isPerfect ? (
                                          <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                                        ) : (
                                          <XCircle className="h-5 w-5 text-amber-700" />
                                        )}
                                        <span className="text-sm font-bold text-slate-900 sm:text-base">
                                          {currentSingleResult.isPerfect
                                            ? 'Xuất sắc! Bạn chọn đủ toàn bộ ý đúng và không dính ý nhiễu.'
                                            : `Đúng ${currentSingleResult.correctPicked}/${currentSingleResult.correctTotal} ý · Bỏ sót ${currentSingleResult.missedCount} · Chọn nhầm ${currentSingleResult.wrongPicked}`}
                                        </span>
                                      </div>
                                      <span className="rounded-md bg-white px-3 py-1 text-sm font-bold text-slate-900 ring-1 ring-slate-200">
                                        {formatScore(currentSingleResult.score)} /{' '}
                                        {currentSingleResult.maxScore} điểm
                                      </span>
                                    </div>
                                  </div>

                                  {/* Per-Option Detailed Feedback */}
                                  <div className="space-y-2">
                                    {currentSingleResult.optionFeedback.map((fb) => (
                                      <OptionFeedbackCard key={fb.id} fb={fb} />
                                    ))}
                                  </div>

                                  {/* Full Reference Answer */}
                                  <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                                    <p className="mb-1 text-xs font-bold uppercase tracking-wide text-accent">
                                      Đáp án hoàn chỉnh để đối chiếu
                                    </p>
                                    <MarkdownRenderer
                                      content={currentSingleResult.referenceAnswerMd}
                                    />
                                  </div>

                                  {/* Action bar */}
                                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                                    <div className="flex flex-wrap gap-2">
                                      <button
                                        type="button"
                                        disabled={loadingPractice}
                                        onClick={() =>
                                          void loadPracticeRound(
                                            'single_question',
                                            singleQuestionNum,
                                            useEquivalentWording,
                                          )
                                        }
                                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                                      >
                                        <RotateCcw className="h-3.5 w-3.5" />
                                        Làm lại (trộn thứ tự mới)
                                      </button>
                                      {mistakeSummary && mistakeSummary.activeReviewCount > 0 && (
                                        <button
                                          type="button"
                                          onClick={() => setRecallMode('mistake_review')}
                                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                                        >
                                          <Sparkles className="h-3.5 w-3.5" />
                                          Ôn tập {mistakeSummary.activeReviewCount} ý sai
                                        </button>
                                      )}
                                    </div>

                                    {activeGroupIdx < practiceGroups.length - 1 && (
                                      <button
                                        type="button"
                                        onClick={() => setActiveGroupIdx((i) => i + 1)}
                                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover sm:text-sm"
                                      >
                                        Nhóm tiếp theo
                                        <ChevronRight className="h-4 w-4" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              )}
                            </section>
                          </>
                        ) : null}
                      </div>
                    )}

                    {/* ---- MODE 2 (MIXED EXAM) & MODE 3 (MISTAKE REVIEW) ---- */}
                    {(recallMode === 'mixed_exam' || recallMode === 'mistake_review') && (
                      <div className="space-y-4">
                        {/* Mistake Overview Card for Mode 3 */}
                        {recallMode === 'mistake_review' && mistakeSummary && (
                          <section className="rounded-xl border border-amber-200 bg-white p-4 sm:p-5">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 sm:text-base">
                                  <Sparkles className="h-4 w-4 text-amber-600" />
                                  Hồ sơ các ý cần ôn tập lại (cá nhân hóa)
                                </h3>
                                <p className="mt-0.5 text-xs text-slate-600">
                                  Hệ thống tự động ghi nhận luận điểm bạn từng bỏ sót hoặc ý nhiễu
                                  từng chọn nhầm, đồng thời đổi cách diễn đạt để tránh học thuộc vẹt.
                                </p>
                              </div>
                              {mistakeSummary.totalTrackedMistakes > 0 && (
                                <div>
                                  {confirmResetMistakes ? (
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        disabled={resettingMistakes}
                                        onClick={() => void handleResetMistakes()}
                                        className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                                      >
                                        Xác nhận xóa lịch sử sai
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmResetMistakes(false)}
                                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-600"
                                      >
                                        Hủy
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setConfirmResetMistakes(true)}
                                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                                    >
                                      Đặt lại lịch sử ý sai
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>

                            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
                              <div className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50/60 px-3.5 py-2.5 sm:flex-col sm:items-start sm:justify-between sm:p-3">
                                <p className="text-xs font-medium text-amber-900 sm:text-[11px]">
                                  Luận điểm hay bỏ sót
                                </p>
                                <p className="text-lg font-bold text-amber-900 sm:mt-1 sm:text-xl">
                                  {mistakeSummary.missedCorrectActiveCount}
                                </p>
                              </div>
                              <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50/60 px-3.5 py-2.5 sm:flex-col sm:items-start sm:justify-between sm:p-3">
                                <p className="text-xs font-medium text-red-900 sm:text-[11px]">
                                  Ý nhiễu từng chọn nhầm
                                </p>
                                <p className="text-lg font-bold text-red-800 sm:mt-1 sm:text-xl">
                                  {mistakeSummary.wrongDistractorActiveCount}
                                </p>
                              </div>
                              <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5 sm:flex-col sm:items-start sm:justify-between sm:p-3">
                                <p className="text-xs font-medium text-emerald-900 sm:text-[11px]">
                                  Đã khắc phục
                                </p>
                                <p className="text-lg font-bold text-emerald-800 sm:mt-1 sm:text-xl">
                                  {mistakeSummary.masteredMistakeCount}
                                </p>
                              </div>
                            </div>
                          </section>
                        )}

                        {loadingPractice ? (
                          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                            Đang tạo đề luyện nhớ với thứ tự ngẫu nhiên...
                          </div>
                        ) : roundResult ? (
                          /* Full Result Screen for Mode 2 & Mode 3 */
                          <section className="space-y-4">
                            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-accent">
                                    {recallMode === 'mixed_exam'
                                      ? `Kết quả Kiểm tra tổng hợp (${questionScopeLabel})`
                                      : 'Kết quả Ôn tập ý sai (Diễn đạt mới)'}
                                  </span>
                                  <h3 className="mt-2 text-2xl font-bold text-slate-900">
                                    {formatScore(roundResult.totalScore)} /{' '}
                                    {roundResult.maxTotalScore} điểm
                                  </h3>
                                  <p className="mt-0.5 text-sm text-slate-600">
                                    Đạt trọn vẹn{' '}
                                    <strong>
                                      {roundResult.perfectGroupCount}/{roundResult.totalGroupCount}
                                    </strong>{' '}
                                    nhóm ý · Độ chính xác:{' '}
                                    <strong className="text-accent">
                                      {roundResult.accuracyPercent}%
                                    </strong>
                                  </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                  <button
                                    type="button"
                                    disabled={loadingPractice}
                                    onClick={() =>
                                      void loadPracticeRound(
                                        recallMode,
                                        undefined,
                                        useEquivalentWording,
                                      )
                                    }
                                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover disabled:opacity-50 sm:text-sm"
                                  >
                                    <RotateCcw className="h-4 w-4" />
                                    {recallMode === 'mixed_exam'
                                      ? 'Làm đề trộn mới'
                                      : 'Ôn lại lượt mới'}
                                  </button>
                                  {recallMode === 'mixed_exam' &&
                                    roundResult.mistakeSummary.activeReviewCount > 0 && (
                                      <button
                                        type="button"
                                        onClick={() => setRecallMode('mistake_review')}
                                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 sm:text-sm"
                                      >
                                        <Sparkles className="h-4 w-4" />
                                        Ôn tập {roundResult.mistakeSummary.activeReviewCount} ý sai
                                      </button>
                                    )}
                                </div>
                              </div>
                            </div>

                            {roundResult.results.map((res, idx) => (
                              <article
                                key={`${res.essayId}-${res.groupId}`}
                                className="rounded-xl border border-slate-200 bg-white p-5"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div>
                                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                                      <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                                        Phần {idx + 1}
                                      </span>
                                      <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-accent">
                                        {res.sectionLabel}
                                      </span>
                                    </div>
                                    <h4 className="mt-2 text-base font-bold text-slate-900">
                                      {res.title}
                                    </h4>
                                    <p className="mt-0.5 text-xs text-slate-600">{res.prompt}</p>
                                  </div>
                                  <span
                                    className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-bold ${
                                      res.isPerfect
                                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                                        : 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                                    }`}
                                  >
                                    {formatScore(res.score)}/{res.maxScore} điểm · Đúng{' '}
                                    {res.correctPicked}/{res.correctTotal}
                                  </span>
                                </div>

                                <div className="mt-3 space-y-2">
                                  {res.optionFeedback.map((fb) => (
                                    <OptionFeedbackCard key={fb.id} fb={fb} />
                                  ))}
                                </div>

                                <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50/50 p-3.5">
                                  <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-accent">
                                    Đáp án hoàn chỉnh để đối chiếu
                                  </p>
                                  <MarkdownRenderer content={res.referenceAnswerMd} />
                                </div>
                              </article>
                            ))}
                          </section>
                        ) : practiceGroups.length === 0 ? (
                          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
                            <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
                            <h3 className="mt-2 text-base font-bold text-slate-900">
                              {recallMode === 'mistake_review'
                                ? 'Hiện không còn ý sai nào cần ôn tập!'
                                : 'Chưa có nhóm ý nào sẵn sàng.'}
                            </h3>
                            <p className="mx-auto mt-1 max-w-md text-xs text-slate-600 sm:text-sm">
                              {recallMode === 'mistake_review'
                                ? 'Hãy làm Chế độ 1 (Luyện từng câu) hoặc Chế độ 2 (Kiểm tra tổng hợp). Nếu có luận điểm bị bỏ sót hoặc ý nhiễu chọn nhầm, hệ thống sẽ tự động gom vào đây.'
                                : 'Quản trị viên chưa bật chế độ luyện nhớ cho các câu tự luận Lịch sử 12.'}
                            </p>
                            {recallMode === 'mistake_review' && (
                              <button
                                type="button"
                                onClick={() => setRecallMode('mixed_exam')}
                                className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover"
                              >
                                <Shuffle className="h-4 w-4" />
                                Làm bài Kiểm tra tổng hợp ngay
                              </button>
                            )}
                          </div>
                        ) : (
                          /* Active Exam / Mistake Review Form (NO ANSWERS SHOWN BEFORE SUBMIT) */
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
                              <div className="flex flex-wrap items-center gap-2">
                                <Layers className="h-4 w-4 text-accent" />
                                <span className="font-semibold text-slate-800">
                                  {recallMode === 'mixed_exam'
                                    ? `Đề tổng hợp đã trộn ngẫu nhiên (${practiceGroups.length} nhóm ý từ ${questionScopeLabel})`
                                    : `Phiên ôn tập ý sai (${practiceGroups.length} nhóm · diễn đạt mới)`}
                                </span>
                                <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                                  Đã chọn ý: {selectedGroupCount}/{practiceGroups.length} nhóm
                                </span>
                              </div>
                              <span className="text-slate-500">
                                Đáp án chỉ hiển thị sau khi bấm Nộp bài
                              </span>
                            </div>

                            {practiceGroups.map((group, gIdx) => {
                              const picked = selections[group.groupId] ?? [];
                              return (
                                <article
                                  key={`${group.essayId}-${group.groupId}`}
                                  className="rounded-xl border border-slate-200 bg-white p-5"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="rounded bg-slate-900 px-2 py-0.5 font-bold text-white">
                                        Phần {gIdx + 1}/{practiceGroups.length}
                                      </span>
                                      <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-accent">
                                        {group.sectionLabel}
                                      </span>
                                      {group.isRephrased && (
                                        <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
                                          Diễn đạt mới ({group.weakOptionCount ?? 0} ý từng sai)
                                        </span>
                                      )}
                                    </div>
                                    <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                                      Đã chọn: {picked.length}/{group.options.length} ý
                                    </span>
                                  </div>

                                  <h3 className="mt-2.5 text-base font-bold text-slate-900">
                                    {group.title}
                                  </h3>
                                  <p className="mt-1 text-sm text-slate-700">{group.prompt}</p>

                                  <div
                                    className="mt-3.5 space-y-2"
                                    role="group"
                                    aria-label={group.title}
                                  >
                                    {group.options.map((opt) => {
                                      const checked = picked.includes(opt.id);
                                      return (
                                        <button
                                          key={opt.id}
                                          type="button"
                                          role="checkbox"
                                          aria-checked={checked}
                                          onClick={() => toggleOption(group.groupId, opt.id)}
                                          className={`flex min-h-11 w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm leading-relaxed transition ${
                                            checked
                                              ? 'border-accent bg-blue-50/70 text-slate-900'
                                              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                                          }`}
                                        >
                                          <span
                                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                              checked
                                                ? 'border-accent bg-accent text-white'
                                                : 'border-slate-300 bg-white text-transparent'
                                            }`}
                                          >
                                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                          </span>
                                          <span className="flex-1">{opt.text}</span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </article>
                              );
                            })}

                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
                              <p className="text-xs text-slate-600 sm:text-sm">
                                Đã chọn ý cho{' '}
                                <strong className="text-slate-900">
                                  {selectedGroupCount}/{practiceGroups.length}
                                </strong>{' '}
                                nhóm. Kiểm tra kỹ trước khi nộp bài.
                              </p>
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() => void handleSubmitFullRound()}
                                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                              >
                                <ClipboardCheck className="h-4 w-4" />
                                {submitting
                                  ? 'Đang chấm bài...'
                                  : recallMode === 'mixed_exam'
                                    ? 'Nộp bài kiểm tra tổng hợp'
                                    : 'Nộp bài ôn tập ý sai'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
