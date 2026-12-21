import { ArrowLeft, BookOpen, CheckCircle2, MinusCircle, Trophy, XCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  DIFFICULTY_LABELS,
  getLessonShortLabel,
  QUESTION_TYPE_LABELS,
  SOURCE_LABELS,
  SUBJECT_MAP,
  type McqOptionKey,
  type PartialTfAnswer,
  type ShortAnswerUserAnswer,
  type StatementKey,
  type SubmittedAttemptResponse,
  type TfAnswer,
} from '@shared/types';
import { ChemText, formatCalculationDisplay } from '../components/ChemTextRenderer';
import { Header } from '../components/Header';
import { api, ApiError } from '../lib/api';
import { formatDateTime, formatDuration, formatScore } from '../lib/format';

const MCQ_KEYS: McqOptionKey[] = ['A', 'B', 'C', 'D'];
const STMT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

export function ResultPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const initialFromState = (location.state as { initialResult?: SubmittedAttemptResponse } | null)
    ?.initialResult;

  const [result, setResult] = useState<SubmittedAttemptResponse | null>(
    initialFromState && initialFromState.attemptId === attemptId ? initialFromState : null,
  );
  const [loading, setLoading] = useState(!result);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'incorrect'>('all');

  useEffect(() => {
    if (!attemptId) return;
    if (result && result.attemptId === attemptId) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    api
      .getAttempt(attemptId)
      .then((res) => {
        if (cancelled) return;
        if (res.status === 'in_progress') {
          navigate(`/quiz/${res.attemptId}`, { replace: true });
          return;
        }
        setResult(res);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof ApiError ? err.message : 'Không thể tải kết quả bài làm.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [attemptId, navigate, result]);

  const visibleItems = useMemo(() => {
    if (!result) return [];
    return result.items
      .map((item, idx) => ({ item, number: idx + 1 }))
      .filter((entry) => (filter === 'all' ? true : !entry.item.isFullyCorrect));
  }, [filter, result]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="p-10 text-center text-sm text-slate-500">Đang tải kết quả...</div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-red-700">{error ?? 'Không tìm thấy kết quả.'}</p>
            <Link
              to="/"
              className="mt-4 inline-flex rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white"
            >
              Về trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const wrongOrPartial = result.totalQuestions - result.correctCount;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <Header />

      <main className="mx-auto max-w-4xl px-4 pt-6 sm:pt-8">
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Tổng kết phiên luyện tập ·{' '}
                <span className="text-accent">
                  {SUBJECT_MAP[result.subject]?.name ?? result.subject}
                </span>
                {result.lessonFilter && (
                  <>
                    {' '}
                    ·{' '}
                    <span className="text-slate-700">
                      {getLessonShortLabel(result.lessonFilter)}
                    </span>
                  </>
                )}
                {result.questionTypeFilter && result.questionTypeFilter !== 'all' && (
                  <> · {QUESTION_TYPE_LABELS[result.questionTypeFilter]}</>
                )}{' '}
                · Đã làm {result.totalQuestions} câu
              </p>
              <h1 className="mt-1 text-3xl font-bold text-slate-900">
                {formatScore(result.score)} điểm
              </h1>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Điểm kiến thức: <strong>{formatScore(result.accuracyPoints)}</strong>/
                {formatScore(result.maxAccuracyPoints)}
                {result.speedBonus > 0 && (
                  <>
                    {' '}
                    · Thưởng tốc độ: <strong>+{formatScore(result.speedBonus)}</strong>
                  </>
                )}{' '}
                · Lưu lúc {formatDateTime(result.completedAt)}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {result.knowledgeLessonId && (
                <Link
                  to={`/knowledge/${result.knowledgeLessonId}`}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-accent hover:bg-blue-100/70"
                >
                  <BookOpen className="h-4 w-4" />
                  Quay lại bài lý thuyết
                </Link>
              )}
              <Link
                to="/"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Trang chủ
              </Link>
              <Link
                to={`/leaderboard?subject=${result.subject}`}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                <Trophy className="h-4 w-4" />
                Bảng xếp hạng
              </Link>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs text-slate-500">Số câu đúng</p>
              <p className="mt-1 text-xl font-bold text-green-700">{result.correctCount}</p>
              {result.tfStatementsTotal > 0 && (
                <p className="text-[11px] text-slate-500">
                  Đ/S: {result.tfStatementsCorrect}/{result.tfStatementsTotal} ý đúng
                </p>
              )}
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs text-slate-500">Số câu sai</p>
              <p className="mt-1 text-xl font-bold text-red-700">{wrongOrPartial}</p>
              {result.partialCount > 0 && (
                <p className="text-[11px] text-slate-500">
                  Gồm {result.partialCount} câu Đ/S đúng một phần
                </p>
              )}
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs text-slate-500">Thời gian hoàn thành</p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                {formatDuration(result.completionTime)}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs text-slate-500">Phần trăm chính xác</p>
              <p className="mt-1 text-xl font-bold text-accent">{result.accuracyPercent}%</p>
            </div>
          </div>
        </section>

        <section className="mt-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Đáp án và giải thích chi tiết
            </h2>
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`rounded-md px-3 py-1.5 ${
                  filter === 'all' ? 'bg-accent text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả ({result.totalQuestions})
              </button>
              <button
                type="button"
                onClick={() => setFilter('incorrect')}
                className={`rounded-md px-3 py-1.5 ${
                  filter === 'incorrect'
                    ? 'bg-accent text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Chưa đúng trọn vẹn ({wrongOrPartial})
              </button>
            </div>
          </div>

          {visibleItems.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-green-700">
              Xuất sắc! Bạn đã trả lời đúng trọn vẹn tất cả các câu hỏi trong lượt này.
            </div>
          ) : (
            <div className="space-y-4">
              {visibleItems.map(({ item, number }) => {
                const lessonLabel = getLessonShortLabel(item.lesson);
                const badge = item.isFullyCorrect
                  ? {
                      text: `Đúng (+${formatScore(item.earnedPoints)}đ)`,
                      cls: 'bg-green-50 text-green-700 border-green-200',
                      Icon: CheckCircle2,
                    }
                  : item.isPartiallyCorrect
                    ? {
                        text: `Đúng ${item.correctStatementsCount}/4 ý (+${formatScore(item.earnedPoints)}đ)`,
                        cls: 'bg-amber-50 text-amber-800 border-amber-200',
                        Icon: MinusCircle,
                      }
                    : {
                        text: 'Sai (0đ)',
                        cls: 'bg-red-50 text-red-700 border-red-200',
                        Icon: XCircle,
                      };

                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span className="font-bold text-slate-900">Câu {number}</span>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                          {lessonLabel}
                        </span>
                        <span>{QUESTION_TYPE_LABELS[item.questionType]}</span>
                        <span>• {DIFFICULTY_LABELS[item.difficulty]}</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-xs font-semibold ${badge.cls}`}
                      >
                        <badge.Icon className="h-3.5 w-3.5" />
                        {badge.text}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
                      <ChemText text={item.questionText} />
                    </p>

                    {item.passage && (
                      <blockquote className="mt-3 rounded-lg border-l-4 border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        <ChemText text={item.passage} />
                      </blockquote>
                    )}

                    {item.media && item.media.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {item.media.map((m, mIdx) => (
                          <figure
                            key={mIdx}
                            className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-center"
                          >
                            <img
                              src={m.url}
                              alt={m.alt}
                              className="mx-auto max-h-60 w-auto max-w-full rounded bg-white object-contain"
                            />
                            {m.caption && (
                              <figcaption className="mt-1.5 text-xs text-slate-500">
                                <ChemText text={m.caption} preserveLineBreaks={false} />
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    )}

                    {item.questionType === 'mcq' && item.options && (
                      <div className="mt-3 space-y-2">
                        {MCQ_KEYS.map((key) => {
                          const isCorrect = item.correctAnswer === key;
                          const isSelected = item.userAnswer === key;
                          let cls = 'border-slate-200 bg-white text-slate-700';
                          if (isCorrect) {
                            cls = 'border-green-300 bg-green-50 text-green-900 font-medium';
                          } else if (isSelected && !isCorrect) {
                            cls = 'border-red-300 bg-red-50 text-red-900';
                          }
                          return (
                            <div
                              key={key}
                              className={`flex items-start justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm ${cls}`}
                            >
                              <span>
                                <strong className="mr-1.5">{key}.</strong>
                                <ChemText text={item.options![key]} />
                              </span>
                              <span className="shrink-0 text-xs font-semibold">
                                {isCorrect
                                  ? isSelected
                                    ? 'Bạn chọn · Đáp án đúng'
                                    : 'Đáp án đúng'
                                  : isSelected
                                    ? 'Bạn chọn'
                                    : ''}
                              </span>
                            </div>
                          );
                        })}
                        {!item.userAnswer && (
                          <p className="text-xs text-red-700">Bạn đã bỏ trống câu này.</p>
                        )}
                      </div>
                    )}

                    {item.questionType === 'true_false' && item.statements && (
                      <div className="mt-3 space-y-2">
                        {STMT_KEYS.map((key) => {
                          const expected = (item.correctAnswer as TfAnswer)[key];
                          const chosen =
                            item.userAnswer &&
                            typeof item.userAnswer === 'object' &&
                            !('mode' in item.userAnswer)
                              ? (item.userAnswer as PartialTfAnswer)[key]
                              : undefined;
                          const ok = chosen === expected;
                          return (
                            <div
                              key={key}
                              className={`flex flex-col gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between ${
                                ok
                                  ? 'border-green-200 bg-green-50/70 text-slate-900'
                                  : 'border-red-200 bg-red-50/70 text-slate-900'
                              }`}
                            >
                              <span>
                                <strong className="mr-1.5">{key})</strong>
                                <ChemText text={item.statements![key]} />
                              </span>
                              <span className="shrink-0 text-xs">
                                Bạn chọn:{' '}
                                <strong>
                                  {chosen === true ? 'Đúng' : chosen === false ? 'Sai' : 'Trống'}
                                </strong>{' '}
                                · Đáp án:{' '}
                                <strong className="text-slate-900">
                                  {expected ? 'Đúng' : 'Sai'}
                                </strong>
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {item.questionType === 'short_answer' && item.shortAnswerConfig && (
                      <div className="mt-3 space-y-2">
                        {item.shortAnswerConfig.mode === 'select_count' ? (
                          <div className="space-y-1.5">
                            {item.shortAnswerConfig.items.map((opt) => {
                              const picked =
                                item.userAnswer &&
                                typeof item.userAnswer === 'object' &&
                                'mode' in item.userAnswer &&
                                (item.userAnswer as ShortAnswerUserAnswer).mode === 'select_count'
                                  ? (
                                      item.userAnswer as {
                                        mode: 'select_count';
                                        selectedIds: string[];
                                      }
                                    ).selectedIds.includes(opt.id)
                                  : false;
                              const rowCls =
                                picked && opt.isCorrect
                                  ? 'border-green-300 bg-green-50/80'
                                  : picked && !opt.isCorrect
                                    ? 'border-red-300 bg-red-50/80'
                                    : !picked && opt.isCorrect
                                      ? 'border-amber-300 bg-amber-50/80'
                                      : 'border-slate-200 bg-slate-50/60';
                              const tag =
                                picked && opt.isCorrect
                                  ? 'Chọn đúng'
                                  : picked && !opt.isCorrect
                                    ? 'Chọn nhầm'
                                    : !picked && opt.isCorrect
                                      ? 'Bị bỏ sót'
                                      : 'Không thỏa mãn';
                              return (
                                <div key={opt.id} className={`rounded-lg border px-3 py-2 text-xs sm:text-sm ${rowCls}`}>
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-medium text-slate-900">
                                      <ChemText text={opt.label} />
                                    </span>
                                    <span className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200">
                                      {tag}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-xs text-slate-600">
                                    <ChemText text={opt.explanation} />
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm">
                            <span>
                              Bạn nhập:{' '}
                              <strong className="text-slate-900">
                                {item.userAnswer &&
                                typeof item.userAnswer === 'object' &&
                                'value' in item.userAnswer
                                  ? String(item.userAnswer.value)
                                  : '(Trống)'}
                              </strong>
                            </span>
                            <span className="text-slate-300">·</span>
                            <span>
                              Đáp án đúng:{' '}
                              <strong className="text-green-800">
                                <ChemText
                                  text={
                                    item.shortAnswerConfig.mode === 'calculation'
                                      ? formatCalculationDisplay(
                                          item.shortAnswerConfig.displayAnswer,
                                          item.shortAnswerConfig.unit,
                                        )
                                      : item.shortAnswerConfig.displayAnswer
                                  }
                                  preserveLineBreaks={false}
                                />
                              </strong>
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-3.5 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      <strong className="text-slate-900">Giải thích:</strong>{' '}
                      <ChemText text={item.explanation} />
                      <span className="mt-1 block text-[11px] text-slate-500">
                        Nguồn: {SOURCE_LABELS[item.source]} — {item.sourceRef} ({item.id})
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
