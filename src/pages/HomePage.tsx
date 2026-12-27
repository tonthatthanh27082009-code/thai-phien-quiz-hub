import {
  BookMarked,
  BookOpen,
  ChevronRight,
  ClipboardList,
  Dna,
  FlaskConical,
  Globe2,
  MessageSquarePlus,
  Play,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  getLessonShortLabel,
  SUBJECT_MAP,
  SUBJECTS,
  type AttemptSummary,
  type LessonId,
  type LessonQuestionCounts,
  type QuestionTypeFilter,
  type SubjectCounts,
  type SubjectId,
} from '@shared/types';
import { Header } from '../components/Header';
import { QuestionCountModal } from '../components/QuestionCountModal';
import { useSession } from '../context/SessionContext';
import { api, ApiError } from '../lib/api';
import { formatDateTime, formatDuration, formatScore } from '../lib/format';

export function HomePage() {
  const {
    player,
    subjectCounts: initialCounts,
    knowledgeCounts,
    essayCounts,
    scoringConfig,
    refreshSession,
  } = useSession();
  const navigate = useNavigate();

  const [activeAttempt, setActiveAttempt] = useState<AttemptSummary | null>(null);
  const [recentAttempts, setRecentAttempts] = useState<AttemptSummary[]>([]);
  const [counts, setCounts] = useState<SubjectCounts>(initialCounts);
  const [subjectTypeCounts, setSubjectTypeCounts] = useState<
    Partial<Record<SubjectId, LessonQuestionCounts>>
  >({});
  const [subjectLessonCounts, setSubjectLessonCounts] = useState<
    Partial<Record<SubjectId, Record<string, LessonQuestionCounts>>>
  >({});
  const [historyFilter, setHistoryFilter] = useState<SubjectId | 'all'>('all');
  const [loadingList, setLoadingList] = useState(true);

  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('lich-su-12');
  const [modalOpen, setModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [abandoning, setAbandoning] = useState(false);

  const loadAttempts = useCallback(async () => {
    setLoadingList(true);
    try {
      const data = await api.getMyAttempts();
      setActiveAttempt(data.activeAttempt);
      setRecentAttempts(data.recentAttempts);
      setCounts(data.subjectCounts);
      if (data.subjectTypeCounts) {
        setSubjectTypeCounts(data.subjectTypeCounts);
      }
      if (data.subjectLessonCounts) {
        setSubjectLessonCounts(data.subjectLessonCounts);
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        await refreshSession();
        navigate('/access', { replace: true });
      }
    } finally {
      setLoadingList(false);
    }
  }, [navigate, refreshSession]);

  useEffect(() => {
    void loadAttempts();
  }, [loadAttempts]);

  function openSubjectModal(subjectId: SubjectId) {
    setSelectedSubject(subjectId);
    setCreateError(null);
    setModalOpen(true);
  }

  async function handleStartQuiz(
    count: number,
    questionType?: QuestionTypeFilter,
    lesson?: LessonId | null,
  ) {
    setCreating(true);
    setCreateError(null);
    try {
      const created = await api.createAttempt(selectedSubject, count, {
        ...(questionType && questionType !== 'all' ? { questionType } : {}),
        ...(lesson ? { lesson } : {}),
      });
      setModalOpen(false);
      navigate(`/quiz/${created.attemptId}`, { state: { initialAttempt: created } });
    } catch (err) {
      setCreateError(err instanceof ApiError ? err.message : 'Không thể tạo phiên luyện tập mới.');
    } finally {
      setCreating(false);
    }
  }

  async function handleAbandonActive() {
    if (!activeAttempt || abandoning) return;
    setAbandoning(true);
    try {
      await api.abandonAttempt(activeAttempt.attemptId);
      setActiveAttempt(null);
    } finally {
      setAbandoning(false);
    }
  }

  const visibleRecent =
    historyFilter === 'all'
      ? recentAttempts
      : recentAttempts.filter((item) => item.subject === historyFilter);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              Trường THPT Thái Phiên
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              THÁI PHIÊN QUIZ HUB
            </h1>
            {player && (
              <p className="mt-1.5 text-sm text-slate-600">
                Xin chào <strong className="text-slate-900">{player.displayName}</strong> · Chọn
                môn học bên dưới để bắt đầu ôn tập tương tác từng câu.
              </p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Link
              to="/knowledge"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              <BookMarked className="h-4 w-4" />
              TỔNG HỢP KIẾN THỨC
            </Link>
            <Link
              to="/leaderboard"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Trophy className="h-4 w-4 text-accent" />
              BẢNG XẾP HẠNG
            </Link>
            <Link
              to="/feedback"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <MessageSquarePlus className="h-4 w-4 text-accent" />
              Đóng góp ý kiến
            </Link>
          </div>
        </section>

        <section className="mt-6" aria-labelledby="subjects-heading">
          <h2 id="subjects-heading" className="mb-3 text-base font-bold text-slate-900 sm:text-lg">
            Chọn môn học ôn tập
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {SUBJECTS.map((subj) => {
              const qCount = counts[subj.id] ?? 0;
              const kCount = knowledgeCounts[subj.id] ?? 0;
              const eCount = essayCounts[subj.id] ?? 0;
              const Icon =
                subj.id === 'dia-ly-12'
                  ? Globe2
                  : subj.id === 'hoa-hoc-12'
                    ? FlaskConical
                    : subj.id === 'sinh-hoc-12'
                      ? Dna
                      : BookOpen;
              const isReady = qCount > 0;
              return (
                <article
                  key={subj.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-accent">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        <span
                          className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                            isReady
                              ? 'bg-green-50 text-green-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {isReady ? `${qCount} câu hỏi` : 'Chưa có câu hỏi'}
                        </span>
                        {kCount > 0 && (
                          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-accent">
                            {kCount} lý thuyết
                          </span>
                        )}
                        {eCount > 0 && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                            {eCount} tự luận
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900">{subj.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {isReady
                        ? subj.description
                        : `Cấu trúc ngân hàng môn ${subj.name} đã sẵn sàng. Giáo viên có thể thêm hoặc nhập dữ liệu câu hỏi chính thức trong trang Quản trị.`}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2">
                    <button
                      type="button"
                      onClick={() => openSubjectModal(subj.id)}
                      className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
                        isReady
                          ? 'bg-accent text-white hover:bg-accent-hover'
                          : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Play className="h-4 w-4" />
                      {isReady ? 'Bắt đầu ôn tập' : 'Xem trạng thái'}
                    </button>
                    <div className="flex flex-wrap items-center gap-2">
                      {eCount > 0 && (
                        <Link
                          to={
                            subj.id === 'lich-su-12'
                              ? '/history-essays'
                              : subj.id === 'sinh-hoc-12'
                                ? '/essays?subject=sinh-hoc-12'
                                : '/essays'
                          }
                          className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100/70"
                        >
                          <ClipboardList className="h-3.5 w-3.5" />
                          {subj.id === 'lich-su-12' ? 'Tự luận & Luyện nhớ' : 'Tự luận'}
                        </Link>
                      )}
                      <Link
                        to={`/knowledge?subject=${subj.id}`}
                        className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-accent hover:text-accent"
                      >
                        <BookMarked className="h-3.5 w-3.5" />
                        Kiến thức
                      </Link>
                      <Link
                        to={`/leaderboard?subject=${subj.id}`}
                        className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        BXH
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {activeAttempt && (
          <section className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 sm:flex-row sm:items-center sm:px-5">
            <div className="text-sm text-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-slate-900">
                  Bạn có một phiên luyện tập đang dang dở
                </p>
                <span className="rounded bg-white px-2 py-0.5 text-xs font-semibold text-accent ring-1 ring-blue-200">
                  {SUBJECT_MAP[activeAttempt.subject]?.name ?? activeAttempt.subject}
                </span>
                {activeAttempt.lessonFilter && (
                  <span className="rounded bg-white px-2 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                    {getLessonShortLabel(activeAttempt.lessonFilter)}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-slate-600">
                Đã trả lời {activeAttempt.answeredCount}/{activeAttempt.totalQuestions} câu · Điểm
                hiện tại: <strong>{formatScore(activeAttempt.score)}</strong> · Bắt đầu{' '}
                {formatDateTime(activeAttempt.startedAt)}
              </p>
            </div>
            <div className="flex w-full shrink-0 gap-2 sm:w-auto">
              <Link
                to={`/quiz/${activeAttempt.attemptId}`}
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover sm:flex-none"
              >
                <RotateCcw className="h-4 w-4" />
                Tiếp tục
              </Link>
              <button
                type="button"
                disabled={abandoning}
                onClick={handleAbandonActive}
                className="min-h-10 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                Hủy lượt
              </button>
            </div>
          </section>
        )}

        <section className="mt-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Thành tích cá nhân gần đây
            </h2>
            {recentAttempts.length > 0 && (
              <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold">
                {(['all', 'lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12'] as const).map(
                  (key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setHistoryFilter(key)}
                    className={`rounded-md px-2.5 py-1 ${
                      historyFilter === key
                        ? 'bg-accent text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {key === 'all' ? 'Tất cả' : SUBJECT_MAP[key].shortName}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {loadingList ? (
              <div className="p-6 text-center text-sm text-slate-500">Đang tải lịch sử...</div>
            ) : visibleRecent.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Chưa có lượt ôn tập nào được lưu
                {historyFilter !== 'all' ? ` cho môn ${SUBJECT_MAP[historyFilter].name}` : ''}. Chọn
                môn học phía trên và nhấn <strong>Bắt đầu ôn tập</strong>.
              </div>
            ) : (
              <ul className="divide-y divide-slate-200">
                {visibleRecent.map((item) => (
                  <li key={item.attemptId}>
                    <Link
                      to={`/results/${item.attemptId}`}
                      className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-slate-50 sm:px-5"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-bold text-slate-900">
                            {formatScore(item.score)} điểm
                          </span>
                          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-accent">
                            {SUBJECT_MAP[item.subject]?.shortName ?? item.subject}
                          </span>
                          {item.lessonFilter && (
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                              {getLessonShortLabel(item.lessonFilter)}
                            </span>
                          )}
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                            {item.totalQuestions} câu
                          </span>
                          <span className="text-xs font-medium text-slate-600">
                            {item.accuracyPercent}% chính xác
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          Đúng trọn vẹn {item.correctCount}/{item.totalQuestions} câu
                          {item.partialCount > 0 ? ` · Đúng một phần ${item.partialCount}` : ''} ·
                          Thời gian {formatDuration(item.completionTime)} ·{' '}
                          {formatDateTime(item.completedAt)}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 text-xs text-slate-500">
          <span>
            THÁI PHIÊN QUIZ HUB · Trường THPT Thái Phiên
            {player ? ` · Mã hồ sơ: ${player.playerId.slice(0, 8).toUpperCase()}` : ''}
          </span>
          <Link to="/admin" className="hover:text-slate-800 hover:underline">
            Quản trị
          </Link>
        </div>
      </footer>

      <QuestionCountModal
        open={modalOpen}
        subject={selectedSubject}
        approvedCount={counts[selectedSubject] ?? 0}
        typeCounts={subjectTypeCounts[selectedSubject]}
        lessonCounts={subjectLessonCounts[selectedSubject]}
        essayCount={essayCounts[selectedSubject] ?? 0}
        scoringConfig={scoringConfig}
        creating={creating}
        error={createError}
        hasActiveAttempt={Boolean(activeAttempt)}
        onClose={() => setModalOpen(false)}
        onSelect={handleStartQuiz}
      />
    </div>
  );
}
