import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Flag, Home } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  getLessonShortLabel,
  QUESTION_TYPE_LABELS,
  SUBJECT_MAP,
  type ActiveAttemptResponse,
  type AnswersMap,
  type GradedQuestionItem,
  type LiveAttemptStats,
  type McqOptionKey,
  type PartialTfAnswer,
  type ShortAnswerUserAnswer,
  type StatementKey,
} from '@shared/types';
import { QuestionCard } from '../components/QuestionCard';
import { api, ApiError } from '../lib/api';
import { formatScore } from '../lib/format';

const STMT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

function findInitialQuestionIndex(data: ActiveAttemptResponse): number {
  const firstUnanswered = data.questions.findIndex((q) => !data.gradedItems[q.id]);
  return firstUnanswered >= 0 ? firstUnanswered : Math.max(0, data.questions.length - 1);
}

export function QuizPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = (location.state as { initialAttempt?: ActiveAttemptResponse } | null)
    ?.initialAttempt;
  const matchedInitial =
    initialFromState && initialFromState.attemptId === attemptId ? initialFromState : null;

  const [attempt, setAttempt] = useState<ActiveAttemptResponse | null>(matchedInitial);
  const [draftAnswers, setDraftAnswers] = useState<AnswersMap>(matchedInitial?.answers ?? {});
  const [gradedItems, setGradedItems] = useState<Record<string, GradedQuestionItem>>(
    matchedInitial?.gradedItems ?? {},
  );
  const [liveStats, setLiveStats] = useState<LiveAttemptStats | null>(
    matchedInitial?.liveStats ?? null,
  );
  const [currentIndex, setCurrentIndex] = useState<number>(
    matchedInitial ? findInitialQuestionIndex(matchedInitial) : 0,
  );

  const [loading, setLoading] = useState(!matchedInitial);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [answering, setAnswering] = useState(false);
  const [answerError, setAnswerError] = useState<string | null>(null);

  const [finishModalOpen, setFinishModalOpen] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [finishError, setFinishError] = useState<string | null>(null);

  useEffect(() => {
    if (!attemptId) return;
    if (attempt && attempt.attemptId === attemptId) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    api
      .getAttempt(attemptId)
      .then((res) => {
        if (cancelled) return;
        if (res.status === 'submitted') {
          navigate(`/results/${res.attemptId}`, { replace: true });
          return;
        }
        setAttempt(res);
        setDraftAnswers(res.answers ?? {});
        setGradedItems(res.gradedItems ?? {});
        setLiveStats(res.liveStats);
        setCurrentIndex(findInitialQuestionIndex(res));
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(
          err instanceof ApiError
            ? err.message
            : 'Không thể tải phiên luyện tập. Vui lòng thử lại.',
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [attempt, attemptId, navigate]);

  async function submitSingleAnswer(
    questionId: string,
    answer: McqOptionKey | PartialTfAnswer | ShortAnswerUserAnswer,
  ) {
    if (!attemptId || answering || gradedItems[questionId]) return;
    setAnswering(true);
    setAnswerError(null);
    try {
      const res = await api.answerQuestion(attemptId, questionId, answer);
      setGradedItems((prev) => ({ ...prev, [questionId]: res.item }));
      setDraftAnswers((prev) => ({ ...prev, [questionId]: res.item.userAnswer }));
      setLiveStats(res.liveStats);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        // Reload session if question was already locked in another tab.
        const refreshed = await api.getAttempt(attemptId);
        if (refreshed.status === 'submitted') {
          navigate(`/results/${attemptId}`, { replace: true });
          return;
        }
        setGradedItems(refreshed.gradedItems);
        setLiveStats(refreshed.liveStats);
      } else {
        setAnswerError(
          err instanceof ApiError ? err.message : 'Không thể chấm câu trả lời. Vui lòng thử lại.',
        );
      }
    } finally {
      setAnswering(false);
    }
  }

  function handleSelectMcq(questionId: string, key: McqOptionKey) {
    if (gradedItems[questionId] || answering) return;
    setDraftAnswers((prev) => ({ ...prev, [questionId]: key }));
    void submitSingleAnswer(questionId, key);
  }

  function handleChangeTfDraft(questionId: string, nextDraft: PartialTfAnswer) {
    if (gradedItems[questionId] || answering) return;
    setDraftAnswers((prev) => ({ ...prev, [questionId]: nextDraft }));
    const isComplete = STMT_KEYS.every((k) => typeof nextDraft[k] === 'boolean');
    if (isComplete) {
      void submitSingleAnswer(questionId, nextDraft);
    }
  }

  function handleChangeShortAnswerDraft(questionId: string, nextDraft: ShortAnswerUserAnswer) {
    if (gradedItems[questionId] || answering) return;
    setDraftAnswers((prev) => ({ ...prev, [questionId]: nextDraft }));
  }

  function handleSubmitShortAnswer(questionId: string, answer: ShortAnswerUserAnswer) {
    if (gradedItems[questionId] || answering) return;
    setDraftAnswers((prev) => ({ ...prev, [questionId]: answer }));
    void submitSingleAnswer(questionId, answer);
  }

  function goToQuestion(nextIdx: number) {
    if (!attempt) return;
    const bounded = Math.max(0, Math.min(attempt.questions.length - 1, nextIdx));
    setCurrentIndex(bounded);
    setAnswerError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleFinishAndSave() {
    if (!attemptId || finishing) return;
    setFinishing(true);
    setFinishError(null);
    try {
      const result = await api.submitAttempt(attemptId);
      navigate(`/results/${result.attemptId}`, {
        replace: true,
        state: { initialResult: result },
      });
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        navigate(`/results/${attemptId}`, { replace: true });
        return;
      }
      setFinishError(
        err instanceof ApiError ? err.message : 'Không thể lưu kết quả. Vui lòng thử lại.',
      );
      setFinishing(false);
    }
  }

  async function handleExitEmpty() {
    if (!attemptId || finishing) return;
    setFinishing(true);
    try {
      await api.abandonAttempt(attemptId);
      navigate('/', { replace: true });
    } catch {
      navigate('/', { replace: true });
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4 text-sm text-slate-600">
        Đang tải phiên luyện tập...
      </div>
    );
  }

  if (loadError || !attempt || !liveStats) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center">
          <p className="text-sm text-red-700">{loadError ?? 'Không tìm thấy phiên luyện tập.'}</p>
          <Link
            to="/"
            className="mt-4 inline-flex min-h-10 items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const currentQuestion = attempt.questions[currentIndex];
  const currentGraded = gradedItems[currentQuestion.id] ?? null;
  const hasNextQuestion = currentIndex < attempt.questions.length - 1;
  const allAnswered = liveStats.answeredCount >= attempt.totalQuestions;
  const progressPercent = Math.round((liveStats.answeredCount / attempt.totalQuestions) * 100);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-2 px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              to="/"
              aria-label="Về trang chủ"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:text-sm"
            >
              <Home className="h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline">Trang chủ</span>
            </Link>
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-accent whitespace-nowrap">
              {SUBJECT_MAP[attempt.subject]?.shortName ?? attempt.subject}
            </span>
            {attempt.lessonFilter && (
              <span className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 sm:inline-block whitespace-nowrap">
                {getLessonShortLabel(attempt.lessonFilter)}
                {attempt.questionTypeFilter && attempt.questionTypeFilter !== 'all'
                  ? ` · ${QUESTION_TYPE_LABELS[attempt.questionTypeFilter]}`
                  : ''}
              </span>
            )}
            <span className="whitespace-nowrap text-xs font-semibold text-slate-900 sm:text-sm">
              Câu {currentIndex + 1} / {attempt.totalQuestions}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {attempt.knowledgeLessonId && (
              <Link
                to={`/knowledge/${attempt.knowledgeLessonId}`}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 sm:text-sm"
                title="Quay lại bài lý thuyết"
              >
                <BookOpen className="h-3.5 w-3.5 text-accent" />
                <span className="hidden md:inline">Bài lý thuyết</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                setFinishError(null);
                setFinishModalOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 sm:px-3.5 sm:py-2 sm:text-sm"
            >
              <Flag className="h-3.5 w-3.5 text-accent" />
              Kết thúc phiên
            </button>
          </div>
        </div>
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-accent transition-[width] duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-3 pt-4 sm:px-4 sm:pt-6">
        <section
          aria-label="Điểm và tiến độ hiện tại"
          className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
        >
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 sm:text-xs">Tổng điểm hiện tại</p>
            <p className="mt-0.5 text-lg font-bold text-accent sm:text-xl">
              {formatScore(liveStats.score)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 sm:text-xs">Đã trả lời</p>
            <p className="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl">
              {liveStats.answeredCount}
              <span className="text-xs font-normal text-slate-400">/{attempt.totalQuestions}</span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 sm:text-xs">Số câu đúng</p>
            <p className="mt-0.5 text-lg font-bold text-green-700 sm:text-xl">
              {liveStats.correctCount}
              {liveStats.partialCount > 0 && (
                <span className="ml-1 text-[11px] font-medium text-amber-700">
                  (+{liveStats.partialCount} phần)
                </span>
              )}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 sm:text-xs">Tỉ lệ chính xác</p>
            <p className="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl">
              {liveStats.answeredCount > 0 ? `${liveStats.accuracyPercent}%` : '—'}
            </p>
          </div>
        </section>

        {answerError && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {answerError}
          </div>
        )}

        <QuestionCard
          index={currentIndex}
          total={attempt.totalQuestions}
          question={currentQuestion}
          draftAnswer={draftAnswers[currentQuestion.id]}
          gradedResult={currentGraded}
          submitting={answering}
          onSelectMcq={(key) => handleSelectMcq(currentQuestion.id, key)}
          onChangeTfDraft={(draft) => handleChangeTfDraft(currentQuestion.id, draft)}
          onChangeShortAnswerDraft={(draft) =>
            handleChangeShortAnswerDraft(currentQuestion.id, draft)
          }
          onSubmitShortAnswer={(ans) => handleSubmitShortAnswer(currentQuestion.id, ans)}
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => goToQuestion(currentIndex - 1)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeft className="h-4 w-4" />
            Câu trước
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {currentGraded && hasNextQuestion && (
              <button
                type="button"
                onClick={() => goToQuestion(currentIndex + 1)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold ${
                  allAnswered
                    ? 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                    : 'bg-accent text-white hover:bg-accent-hover'
                }`}
              >
                Câu tiếp theo
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {currentGraded && (!hasNextQuestion || allAnswered) && (
              <button
                type="button"
                onClick={() => {
                  setFinishError(null);
                  setFinishModalOpen(true);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                <CheckCircle2 className="h-4 w-4" />
                Hoàn thành & lưu kết quả
              </button>
            )}

            {!currentGraded && (
              <span className="text-xs text-slate-500">
                Chọn đáp án để chấm điểm và xem giải thích ngay
              </span>
            )}
          </div>
        </div>
      </main>

      {finishModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="finish-confirm-title"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6">
            <h2 id="finish-confirm-title" className="text-lg font-bold text-slate-900">
              {liveStats.answeredCount > 0
                ? 'Kết thúc phiên luyện tập'
                : 'Chưa trả lời câu hỏi nào'}
            </h2>

            {liveStats.answeredCount > 0 ? (
              <>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Bạn đã trả lời{' '}
                  <strong className="text-slate-900">
                    {liveStats.answeredCount} câu
                  </strong>{' '}
                  (đúng trọn vẹn <strong className="text-green-700">{liveStats.correctCount}</strong>
                  {liveStats.partialCount > 0 ? `, đúng một phần ${liveStats.partialCount}` : ''}),
                  đạt <strong className="text-accent">{formatScore(liveStats.score)} điểm</strong> (
                  {liveStats.accuracyPercent}% chính xác).
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Các câu chưa trả lời sẽ không được cộng điểm. Kết quả của {liveStats.answeredCount}{' '}
                  câu đã làm sẽ được lưu vào lịch sử cá nhân và bảng xếp hạng.
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Bạn chưa trả lời câu nào trong phiên này nên chưa có điểm để lưu vào bảng xếp hạng.
                Bạn muốn tiếp tục luyện tập hay thoát về trang chủ?
              </p>
            )}

            {finishError && (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {finishError}
              </div>
            )}

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={finishing}
                onClick={() => setFinishModalOpen(false)}
                className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Luyện tập tiếp
              </button>
              {liveStats.answeredCount > 0 ? (
                <button
                  type="button"
                  disabled={finishing}
                  onClick={handleFinishAndSave}
                  className="min-h-10 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
                >
                  {finishing ? 'Đang lưu...' : 'Kết thúc & lưu kết quả'}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={finishing}
                  onClick={handleExitEmpty}
                  className="min-h-10 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
                >
                  {finishing ? 'Đang thoát...' : 'Thoát về trang chủ'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
