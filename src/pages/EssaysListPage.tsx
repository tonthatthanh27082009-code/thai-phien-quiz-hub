import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardList,
  Dna,
  FlaskConical,
  Search,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  DIFFICULTY_LABELS,
  getLessonsBySubject,
  getLessonShortLabel,
  type ChemistryEssaySummary,
  type LessonId,
} from '@shared/types';
import { Header } from '../components/Header';
import { api, ApiError } from '../lib/api';

type ProgressFilter = 'all' | 'completed' | 'incomplete';

export function EssaysListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const subject: 'hoa-hoc-12' | 'sinh-hoc-12' =
    searchParams.get('subject') === 'sinh-hoc-12' ? 'sinh-hoc-12' : 'hoa-hoc-12';
  const isBiology = subject === 'sinh-hoc-12';
  const SubjectIcon = isBiology ? Dna : FlaskConical;

  const [essays, setEssays] = useState<ChemistryEssaySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lessonFilter, setLessonFilter] = useState<LessonId | 'all'>('all');
  const [progressFilter, setProgressFilter] = useState<ProgressFilter>('all');
  const [search, setSearch] = useState('');

  const loadEssays = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.listEssays({ subject });
      setEssays(data.essays);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : `Không thể tải danh sách bài tự luận ${isBiology ? 'Sinh học 12' : 'Hóa học 12'}.`,
      );
    } finally {
      setLoading(false);
    }
  }, [isBiology, subject]);

  useEffect(() => {
    setLessonFilter('all');
    setProgressFilter('all');
    setSearch('');
    void loadEssays();
  }, [loadEssays]);

  const lessonsWithEssays = useMemo(() => {
    const present = new Set(essays.map((e) => e.lesson));
    return getLessonsBySubject(subject).filter((l) => present.has(l.id));
  }, [essays, subject]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return essays.filter((item) => {
      if (lessonFilter !== 'all' && item.lesson !== lessonFilter) return false;
      if (progressFilter === 'completed' && !item.isCompleted) return false;
      if (progressFilter === 'incomplete' && item.isCompleted) return false;
      if (q) {
        const hay = `${item.id} ${item.title} ${item.examRef} ${getLessonShortLabel(item.lesson)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [essays, lessonFilter, progressFilter, search]);

  const completedCount = essays.filter((e) => e.isCompleted).length;
  const totalStepsDone = essays.reduce((s, e) => s + e.completedSteps, 0);
  const totalStepsAll = essays.reduce((s, e) => s + e.totalSteps, 0);
  const progressPercent =
    essays.length > 0 ? Math.round((completedCount / essays.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSearchParams({ subject: 'hoa-hoc-12' }, { replace: true })}
                className={`rounded-md px-2.5 py-1 ${
                  !isBiology ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Hóa học 12
              </button>
              <button
                type="button"
                onClick={() => setSearchParams({ subject: 'sinh-hoc-12' }, { replace: true })}
                className={`rounded-md px-2.5 py-1 ${
                  isBiology ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sinh học 12
              </button>
            </div>
            <Link
              to={`/knowledge?subject=${subject}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-accent hover:text-accent"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Lý thuyết {isBiology ? 'Sinh học 12' : 'Hóa học 12'}
            </Link>
          </div>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
                <SubjectIcon className="h-3.5 w-3.5" />
                {isBiology
                  ? 'Sinh học 12 · Tự luận & tự đối chiếu thang điểm'
                  : 'Hóa học 12 · Tự luận theo từng bước'}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                {isBiology ? 'ÔN TẬP TỰ LUẬN SINH HỌC 12' : 'ÔN TẬP TỰ LUẬN HÓA HỌC 12'}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {isBiology
                  ? 'Viết câu trả lời tự luận của riêng bạn, đối chiếu với đáp án mẫu chi tiết và tự đánh giá từng ý theo thang điểm (không chấm sai máy móc theo từng chữ).'
                  : 'Mỗi bài tự luận được tách thành các bước hướng dẫn rõ ràng (cân bằng phương trình, tính số mol, tính khối lượng, lập luận lý thuyết), có gợi ý công thức và lưu tiến độ tự động.'}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-5 rounded-lg border border-slate-100 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="font-semibold text-slate-800">Tiến độ ôn tập tự luận</span>
              <div className="flex flex-wrap items-center gap-3 text-slate-600">
                <span>
                  Hoàn thành:{' '}
                  <strong className="text-slate-900">
                    {completedCount}/{essays.length}
                  </strong>{' '}
                  bài ({progressPercent}%)
                </span>
                <span>
                  Các bước đạt:{' '}
                  <strong className="text-accent">
                    {totalStepsDone}/{totalStepsAll}
                  </strong>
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

          {/* Search & Filters */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm bài tự luận theo chủ đề, mã đề, chất hóa học..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent"
              />
            </div>

            <select
              aria-label="Lọc theo bài học"
              value={lessonFilter}
              onChange={(e) => setLessonFilter(e.target.value as LessonId | 'all')}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
            >
              <option value="all">Tất cả bài học ({essays.length})</option>
              {lessonsWithEssays.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.shortLabel}
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'incomplete', label: 'Chưa xong' },
                  { id: 'completed', label: 'Đã xong' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setProgressFilter(tab.id)}
                  className={`rounded-md px-2.5 py-1.5 ${
                    progressFilter === tab.id
                      ? 'bg-accent text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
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
            Đang tải danh sách bài tự luận...
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Không tìm thấy bài tự luận nào khớp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {filtered.map((essay, idx) => (
              <article
                key={essay.id}
                className={`rounded-xl border bg-white p-4 transition sm:p-5 ${
                  essay.isCompleted
                    ? 'border-emerald-200 bg-emerald-50/15'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-bold text-slate-500">Bài {essay.sortOrder || idx + 1}</span>
                      <span className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-accent">
                        {essay.examRef}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                        {getLessonShortLabel(essay.lesson)}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-600">
                        {DIFFICULTY_LABELS[essay.difficulty]}
                      </span>
                      {essay.isCompleted ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Hoàn thành ({essay.completedSteps}/{essay.totalSteps} bước)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-slate-600">
                          <Circle className="h-3 w-3" />
                          {essay.completedSteps}/{essay.totalSteps} bước
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/essays/${essay.id}`}
                      className="mt-2 block text-base font-bold text-slate-900 hover:text-accent"
                    >
                      {essay.title}
                    </Link>
                  </div>

                  <Link
                    to={`/essays/${essay.id}`}
                    className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm ${
                      essay.isCompleted
                        ? 'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50'
                        : 'bg-accent text-white hover:bg-accent-hover'
                    }`}
                  >
                    <ClipboardList className="h-4 w-4" />
                    {essay.isCompleted
                      ? 'Xem lại'
                      : essay.completedSteps > 0
                        ? 'Tiếp tục làm'
                        : 'Làm theo từng bước'}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
