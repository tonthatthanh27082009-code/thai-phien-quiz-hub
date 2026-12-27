import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  ClipboardList,
  Info,
  Play,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  KNOWLEDGE_IMPORTANCE_LABELS,
  SUBJECT_MAP,
  type KnowledgeImportance,
  type KnowledgeLessonDetail,
  type QuestionTypeFilter,
} from '@shared/types';
import { Header } from '../components/Header';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { PracticeLessonModal } from '../components/PracticeLessonModal';
import { api, ApiError } from '../lib/api';

function importanceBadgeClass(importance: KnowledgeImportance): string {
  if (importance === 'trong_tam') {
    return 'border-blue-200 bg-blue-50 text-blue-700';
  }
  if (importance === 'mo_rong') {
    return 'border-amber-200 bg-amber-50 text-amber-800';
  }
  return 'border-slate-200 bg-slate-100 text-slate-700';
}

export function KnowledgeLessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState<KnowledgeLessonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingProgress, setSavingProgress] = useState(false);

  const [practiceOpen, setPracticeOpen] = useState(false);
  const [creatingQuiz, setCreatingQuiz] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);

  const loadLesson = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getKnowledgeLesson(id);
      setLesson(data.lesson);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Không tải được nội dung bài học.',
      );
      setLesson(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (lessonId) void loadLesson(lessonId);
  }, [lessonId, loadLesson]);

  async function handleToggle(field: 'isCompleted' | 'isBookmarked') {
    if (!lesson) return;
    setSavingProgress(true);
    try {
      const nextVal = field === 'isCompleted' ? !lesson.isCompleted : !lesson.isBookmarked;
      const updated = await api.updateLessonProgress(lesson.id, { [field]: nextVal });
      setLesson((prev) =>
        prev
          ? {
              ...prev,
              isCompleted: updated.isCompleted,
              isBookmarked: updated.isBookmarked,
            }
          : prev,
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Không lưu được trạng thái học tập.');
    } finally {
      setSavingProgress(false);
    }
  }

  async function handleStartPractice(
    questionType: QuestionTypeFilter,
    questionCount: number,
  ) {
    if (!lesson || !lesson.lessonKey) return;
    setCreatingQuiz(true);
    setQuizError(null);
    try {
      const attempt = await api.createAttempt(lesson.subject, questionCount, {
        lesson: lesson.lessonKey,
        questionType,
        knowledgeLessonId: lesson.id,
      });
      setPracticeOpen(false);
      navigate(`/quiz/${attempt.attemptId}`);
    } catch (err) {
      setQuizError(err instanceof ApiError ? err.message : 'Không thể tạo lượt luyện tập.');
    } finally {
      setCreatingQuiz(false);
    }
  }

  const subjectMeta = lesson ? SUBJECT_MAP[lesson.subject] : null;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Link
            to={lesson ? `/knowledge?subject=${lesson.subject}` : '/knowledge'}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại Tổng hợp kiến thức
            {subjectMeta ? ` (${subjectMeta.name})` : ''}
          </Link>

          {lesson && lesson.lessonKey && lesson.questionCounts.total > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuizError(null);
                setPracticeOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-hover sm:text-sm"
            >
              <Play className="h-3.5 w-3.5" />
              Luyện tập bài này ({lesson.questionCounts.total} câu)
            </button>
          )}
        </div>

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Đang tải tài liệu bài học...
          </div>
        ) : error || !lesson ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-sm font-medium text-red-700">
              {error ?? 'Không tìm thấy bài học này.'}
            </p>
            <Link
              to="/knowledge"
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50"
            >
              Về mục Tổng hợp kiến thức
            </Link>
          </div>
        ) : (
          <>
            {/* Lesson Header Card */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                {subjectMeta && (
                  <span className="inline-flex items-center rounded-md bg-accent-light px-2.5 py-0.5 text-xs font-semibold text-accent">
                    {subjectMeta.name}
                  </span>
                )}
                <span
                  className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${importanceBadgeClass(
                    lesson.importance,
                  )}`}
                >
                  {KNOWLEDGE_IMPORTANCE_LABELS[lesson.importance]}
                </span>
                <span className="text-xs text-slate-400">Phiên bản v{lesson.publishedVersion}</span>
              </div>

              {lesson.chapterTitle && (
                <p className="mt-2 text-xs font-medium text-slate-500">{lesson.chapterTitle}</p>
              )}

              <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {lesson.title}
              </h1>

              {lesson.summary && (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{lesson.summary}</p>
              )}

              {/* Actions: Mark Completed & Bookmark */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  disabled={savingProgress}
                  onClick={() => handleToggle('isCompleted')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    lesson.isCompleted
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lesson.isCompleted ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                  {lesson.isCompleted ? 'Đã đánh dấu hoàn thành' : 'Đánh dấu hoàn thành'}
                </button>

                <button
                  type="button"
                  disabled={savingProgress}
                  onClick={() => handleToggle('isBookmarked')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    lesson.isBookmarked
                      ? 'border-amber-200 bg-amber-50 text-amber-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark
                    className={`h-4 w-4 ${lesson.isBookmarked ? 'fill-amber-500' : ''}`}
                  />
                  {lesson.isBookmarked ? 'Đã lưu bài học' : 'Lưu bài học'}
                </button>
              </div>

              {lesson.sourceNote && (
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span>{lesson.sourceNote}</span>
                </div>
              )}
            </section>

            {/* Structured Markdown Content */}
            <article className="mt-5 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
              <MarkdownRenderer content={lesson.contentMd} />
            </article>

            {/* Section E: Self-check / Practice this lesson */}
            <section className="mt-5 rounded-xl border border-blue-200 bg-blue-50/50 p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                    E. Tự kiểm tra – Luyện tập đúng bài này
                  </h2>
                  {lesson.lessonKey && lesson.questionCounts.total > 0 ? (
                    <p className="mt-1 text-sm text-slate-600">
                      Bài học này hiện có{' '}
                      <strong className="text-slate-900">
                        {lesson.questionCounts.total} câu hỏi
                      </strong>{' '}
                      ({lesson.questionCounts.mcq} Trắc nghiệm ABCD ·{' '}
                      {lesson.questionCounts.trueFalse} Đúng/Sai
                      {(lesson.questionCounts.shortAnswer ?? 0) > 0
                        ? ` · ${lesson.questionCounts.shortAnswer} Trả lời ngắn`
                        : ''}
                      ). Bạn có thể chọn luyện riêng từng dạng hoặc tất cả.
                    </p>
                  ) : (
                    <p className="mt-1 text-sm text-slate-600">
                      Bài kiến thức nền này hiện chưa gắn bộ câu hỏi trắc nghiệm riêng. Bạn có thể
                      quay lại trang chủ để luyện tập tổng hợp toàn môn.
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  {(lesson.subject === 'hoa-hoc-12' || lesson.subject === 'sinh-hoc-12') && (
                    <Link
                      to={
                        lesson.subject === 'sinh-hoc-12'
                          ? '/essays?subject=sinh-hoc-12'
                          : '/essays'
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-4 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
                    >
                      <ClipboardList className="h-4 w-4" />
                      {lesson.subject === 'sinh-hoc-12'
                        ? 'Tự luận Sinh 12'
                        : 'Tự luận từng bước'}
                    </Link>
                  )}
                  {lesson.lessonKey && lesson.questionCounts.total > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuizError(null);
                        setPracticeOpen(true);
                      }}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
                    >
                      <Play className="h-4 w-4" />
                      Luyện tập bài này
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Prev / Next lesson navigation */}
            <nav className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {lesson.prevLesson ? (
                <Link
                  to={`/knowledge/${lesson.prevLesson.id}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-slate-300 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-slate-400" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Bài trước
                    </div>
                    <div className="truncate text-sm font-semibold text-slate-800">
                      {lesson.prevLesson.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {lesson.nextLesson && (
                <Link
                  to={`/knowledge/${lesson.nextLesson.id}`}
                  className="flex items-center justify-end gap-3 rounded-xl border border-slate-200 bg-white p-4 text-right hover:border-slate-300 hover:bg-slate-50"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Bài tiếp theo
                    </div>
                    <div className="truncate text-sm font-semibold text-slate-800">
                      {lesson.nextLesson.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </Link>
              )}
            </nav>
          </>
        )}
      </main>

      {lesson && lesson.lessonKey && (
        <PracticeLessonModal
          open={practiceOpen}
          subject={lesson.subject}
          lessonKey={lesson.lessonKey}
          lessonTitle={lesson.title}
          questionCounts={lesson.questionCounts}
          creating={creatingQuiz}
          error={quizError}
          onStart={handleStartPractice}
          onClose={() => {
            if (!creatingQuiz) setPracticeOpen(false);
          }}
        />
      )}
    </div>
  );
}
