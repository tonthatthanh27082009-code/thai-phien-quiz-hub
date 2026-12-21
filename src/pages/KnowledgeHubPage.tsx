import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Play,
  Search,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  KNOWLEDGE_IMPORTANCE_LABELS,
  normalizeSubjectId,
  SUBJECTS,
  type KnowledgeHubResponse,
  type KnowledgeImportance,
  type KnowledgeLessonSummary,
  type QuestionTypeFilter,
  type SubjectId,
} from '@shared/types';
import { Header } from '../components/Header';
import { PracticeLessonModal } from '../components/PracticeLessonModal';
import { api, ApiError } from '../lib/api';

type HubFilter = 'all' | 'trong_tam' | 'nen_mo_rong' | 'completed' | 'bookmarked';

function importanceBadgeClass(importance: KnowledgeImportance): string {
  if (importance === 'trong_tam') {
    return 'border-blue-200 bg-blue-50 text-blue-700';
  }
  if (importance === 'mo_rong') {
    return 'border-amber-200 bg-amber-50 text-amber-800';
  }
  return 'border-slate-200 bg-slate-100 text-slate-700';
}

export function KnowledgeHubPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSubject: SubjectId = normalizeSubjectId(searchParams.get('subject'));

  const [subject, setSubject] = useState<SubjectId>(initialSubject);
  const [hub, setHub] = useState<KnowledgeHubResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<HubFilter>('all');
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const [practiceLesson, setPracticeLesson] = useState<KnowledgeLessonSummary | null>(null);
  const [creatingQuiz, setCreatingQuiz] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);

  const loadHub = useCallback(async (subj: SubjectId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getKnowledgeHub(subj);
      setHub(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Không tải được mục Tổng hợp kiến thức.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadHub(subject);
  }, [subject, loadHub]);

  function handleChangeSubject(next: SubjectId) {
    setSubject(next);
    setFilter('all');
    setSearch('');
    setSearchParams({ subject: next }, { replace: true });
  }

  async function handleToggleProgress(
    lesson: KnowledgeLessonSummary,
    field: 'isCompleted' | 'isBookmarked',
  ) {
    setTogglingId(lesson.id);
    try {
      const nextVal = field === 'isCompleted' ? !lesson.isCompleted : !lesson.isBookmarked;
      const updated = await api.updateLessonProgress(lesson.id, { [field]: nextVal });
      setHub((prev) => {
        if (!prev) return prev;
        const nextLessons = prev.lessons.map((l) =>
          l.id === lesson.id
            ? { ...l, isCompleted: updated.isCompleted, isBookmarked: updated.isBookmarked }
            : l,
        );
        return {
          ...prev,
          lessons: nextLessons,
          stats: {
            ...prev.stats,
            completedCount: nextLessons.filter((l) => l.isCompleted).length,
            bookmarkedCount: nextLessons.filter((l) => l.isBookmarked).length,
          },
        };
      });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Không thể lưu tiến độ học tập.');
    } finally {
      setTogglingId(null);
    }
  }

  async function handleStartLessonPractice(
    questionType: QuestionTypeFilter,
    questionCount: number,
  ) {
    if (!practiceLesson || !practiceLesson.lessonKey) return;
    setCreatingQuiz(true);
    setQuizError(null);
    try {
      const attempt = await api.createAttempt(practiceLesson.subject, questionCount, {
        lesson: practiceLesson.lessonKey,
        questionType,
        knowledgeLessonId: practiceLesson.id,
      });
      setPracticeLesson(null);
      navigate(`/quiz/${attempt.attemptId}`);
    } catch (err) {
      setQuizError(err instanceof ApiError ? err.message : 'Không thể tạo lượt luyện tập.');
    } finally {
      setCreatingQuiz(false);
    }
  }

  const filteredLessons = useMemo(() => {
    if (!hub) return [];
    const term = search.trim().toLowerCase();
    return hub.lessons.filter((ls) => {
      if (filter === 'trong_tam' && ls.importance !== 'trong_tam') return false;
      if (filter === 'nen_mo_rong' && ls.importance === 'trong_tam') return false;
      if (filter === 'completed' && !ls.isCompleted) return false;
      if (filter === 'bookmarked' && !ls.isBookmarked) return false;
      if (term) {
        const hay = `${ls.title} ${ls.summary} ${ls.sourceNote}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [hub, search, filter]);

  const progressPercent =
    hub && hub.stats.totalLessons > 0
      ? Math.round((hub.stats.completedCount / hub.stats.totalLessons) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
        {/* Top bar & Title */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
                <BookOpen className="h-3.5 w-3.5" />
                THÁI PHIÊN QUIZ HUB
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                TỔNG HỢP KIẾN THỨC
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Hệ thống hóa lý thuyết trọng tâm, bảng so sánh, điểm dễ nhầm lẫn và luyện tập trực tiếp theo từng bài học.
              </p>
            </div>

            {/* Subject switcher */}
            <div className="inline-flex shrink-0 flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-1">
              {SUBJECTS.map((subj) => {
                const active = subject === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => handleChangeSubject(subj.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-accent text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {subj.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Learning progress bar */}
          {hub && (
            <div className="mt-5 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-semibold text-slate-800">
                  Tiến độ học tập ({SUBJECTS.find((s) => s.id === subject)?.name})
                </span>
                <div className="flex flex-wrap items-center gap-3 text-slate-600">
                  <span>
                    Hoàn thành:{' '}
                    <strong className="text-slate-900">
                      {hub.stats.completedCount}/{hub.stats.totalLessons}
                    </strong>{' '}
                    bài ({progressPercent}%)
                  </span>
                  <span>
                    Trọng tâm: <strong className="text-accent">{hub.stats.coreCount}</strong>
                  </span>
                  <span>
                    Đã lưu: <strong className="text-amber-700">{hub.stats.bookmarkedCount}</strong>
                  </span>
                </div>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-accent transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Search & Filter chips */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm bài học theo tiêu đề, sự kiện, chủ đề..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'trong_tam', label: 'Trọng tâm' },
                  { id: 'nen_mo_rong', label: 'Nền / Mở rộng' },
                  { id: 'completed', label: 'Đã hoàn thành' },
                  { id: 'bookmarked', label: 'Đã lưu' },
                ] as Array<{ id: HubFilter; label: string }>
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-accent bg-accent-light text-accent'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Đang tải danh sách chương và bài học...
          </div>
        ) : !hub || filteredLessons.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Không tìm thấy bài học nào phù hợp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {hub.chapters.map((chapter) => {
              const chapterLessons = filteredLessons.filter((l) => l.chapterId === chapter.id);
              if (chapterLessons.length === 0) return null;
              return (
                <section key={chapter.id}>
                  <div className="mb-3">
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                      {chapter.title}
                    </h2>
                    {chapter.description && (
                      <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                        {chapter.description}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    {chapterLessons.map((lesson) => {
                      const busy = togglingId === lesson.id;
                      return (
                        <article
                          key={lesson.id}
                          className={`rounded-xl border bg-white p-4 shadow-xs transition sm:p-5 ${
                            lesson.isCompleted
                              ? 'border-emerald-200/90 bg-emerald-50/15'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${importanceBadgeClass(
                                    lesson.importance,
                                  )}`}
                                >
                                  {KNOWLEDGE_IMPORTANCE_LABELS[lesson.importance]}
                                </span>
                                {lesson.questionCounts.total > 0 && (
                                  <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                                    {lesson.questionCounts.total} câu luyện tập (
                                    {lesson.questionCounts.mcq} ABCD ·{' '}
                                    {lesson.questionCounts.trueFalse} Đ/S
                                    {(lesson.questionCounts.shortAnswer ?? 0) > 0
                                      ? ` · ${lesson.questionCounts.shortAnswer} TLN`
                                      : ''}
                                    )
                                  </span>
                                )}
                                {lesson.isCompleted && (
                                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                                    <CheckCircle2 className="h-3 w-3" />
                                    Đã hoàn thành
                                  </span>
                                )}
                              </div>

                              <Link
                                to={`/knowledge/${lesson.id}`}
                                className="mt-2 block text-base font-bold text-slate-900 hover:text-accent"
                              >
                                {lesson.title}
                              </Link>
                              {lesson.summary && (
                                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                  {lesson.summary}
                                </p>
                              )}
                            </div>

                            {/* Quick progress & bookmark toggles */}
                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleToggleProgress(lesson, 'isCompleted')}
                                title={
                                  lesson.isCompleted
                                    ? 'Bỏ đánh dấu hoàn thành'
                                    : 'Đánh dấu đã hoàn thành'
                                }
                                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                                  lesson.isCompleted
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {lesson.isCompleted ? (
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                ) : (
                                  <Circle className="h-3.5 w-3.5" />
                                )}
                                <span className="hidden sm:inline">
                                  {lesson.isCompleted ? 'Đã học' : 'Hoàn thành'}
                                </span>
                              </button>

                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleToggleProgress(lesson, 'isBookmarked')}
                                title={lesson.isBookmarked ? 'Bỏ lưu bài học' : 'Lưu bài học'}
                                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                                  lesson.isBookmarked
                                    ? 'border-amber-200 bg-amber-50 text-amber-700'
                                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                <Bookmark
                                  className={`h-3.5 w-3.5 ${lesson.isBookmarked ? 'fill-amber-500' : ''}`}
                                />
                                <span className="hidden sm:inline">
                                  {lesson.isBookmarked ? 'Đã lưu' : 'Lưu'}
                                </span>
                              </button>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                            <Link
                              to={`/knowledge/${lesson.id}`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-hover sm:text-sm"
                            >
                              <BookOpen className="h-3.5 w-3.5" />
                              Xem lý thuyết
                              <ChevronRight className="h-3.5 w-3.5" />
                            </Link>

                            {lesson.lessonKey && lesson.questionCounts.total > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setQuizError(null);
                                  setPracticeLesson(lesson);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-accent hover:bg-accent-light/40 hover:text-accent sm:text-sm"
                              >
                                <Play className="h-3.5 w-3.5" />
                                Luyện tập bài này
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      {practiceLesson && practiceLesson.lessonKey && (
        <PracticeLessonModal
          open={true}
          subject={practiceLesson.subject}
          lessonKey={practiceLesson.lessonKey}
          lessonTitle={practiceLesson.title}
          questionCounts={practiceLesson.questionCounts}
          creating={creatingQuiz}
          error={quizError}
          onStart={handleStartLessonPractice}
          onClose={() => {
            if (!creatingQuiz) setPracticeLesson(null);
          }}
        />
      )}
    </div>
  );
}
