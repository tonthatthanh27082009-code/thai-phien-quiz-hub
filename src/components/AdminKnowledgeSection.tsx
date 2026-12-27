import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Eye,
  FolderPlus,
  History,
  Pencil,
  Plus,
  RotateCcw,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  getLessonsBySubject,
  KNOWLEDGE_IMPORTANCE_LABELS,
  KNOWLEDGE_STATUS_LABELS,
  SUBJECT_MAP,
  type AdminKnowledgeLesson,
  type KnowledgeChapter,
  type KnowledgeImportance,
  type KnowledgeLessonVersion,
  type KnowledgeStatus,
  type LessonId,
  type SubjectId,
} from '@shared/types';
import { api, ApiError } from '../lib/api';
import { formatDateTime } from '../lib/format';
import { MarkdownRenderer } from './MarkdownRenderer';

interface AdminKnowledgeSectionProps {
  onNotice: (msg: string | null) => void;
  onError: (msg: string | null) => void;
}

const DEFAULT_TEMPLATE = `## A. Kiến thức trọng tâm

- Khái niệm, đặc điểm chính...

## B. Bảng hệ thống hóa

| Tiêu chí | Nội dung |
|---|---|
| Mục 1 | Chi tiết 1 |

## C. Những điểm dễ nhầm lẫn

> **Dễ nhầm:** Giải thích ngắn gọn...

## D. Ghi nhớ nhanh

- Từ khóa 1 · Từ khóa 2
`;

function statusBadgeClass(status: KnowledgeStatus): string {
  if (status === 'published') return 'border-emerald-200 bg-emerald-50 text-emerald-700';
  if (status === 'reviewed') return 'border-blue-200 bg-blue-50 text-blue-700';
  return 'border-slate-200 bg-slate-100 text-slate-700';
}

export function AdminKnowledgeSection({ onNotice, onError }: AdminKnowledgeSectionProps) {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('lich-su-12');
  const [statusFilter, setStatusFilter] = useState<KnowledgeStatus | 'all'>('all');
  const [chapters, setChapters] = useState<KnowledgeChapter[]>([]);
  const [lessons, setLessons] = useState<AdminKnowledgeLesson[]>([]);
  const [publishedCounts, setPublishedCounts] = useState<{
    'lich-su-12': number;
    'dia-ly-12': number;
    'hoa-hoc-12': number;
    'sinh-hoc-12': number;
  }>({
    'lich-su-12': 0,
    'dia-ly-12': 0,
    'hoa-hoc-12': 0,
    'sinh-hoc-12': 0,
  });
  const [loading, setLoading] = useState(false);

  // Chapter modal state
  const [chapterModalOpen, setChapterModalOpen] = useState(false);
  const [editingChapter, setEditingChapter] = useState<KnowledgeChapter | null>(null);
  const [chSubject, setChSubject] = useState<SubjectId>('lich-su-12');
  const [chTitle, setChTitle] = useState('');
  const [chDesc, setChDesc] = useState('');
  const [chOrder, setChOrder] = useState(10);
  const [savingChapter, setSavingChapter] = useState(false);

  // Lesson editor modal state
  const [lessonModalOpen, setLessonModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<AdminKnowledgeLesson | null>(null);
  const [lsSubject, setLsSubject] = useState<SubjectId>('lich-su-12');
  const [lsChapterId, setLsChapterId] = useState('');
  const [lsLessonKey, setLsLessonKey] = useState<string>('');
  const [lsTitle, setLsTitle] = useState('');
  const [lsSummary, setLsSummary] = useState('');
  const [lsImportance, setLsImportance] = useState<KnowledgeImportance>('trong_tam');
  const [lsSourceNote, setLsSourceNote] = useState('');
  const [lsSortOrder, setLsSortOrder] = useState(10);
  const [lsContentMd, setLsContentMd] = useState(DEFAULT_TEMPLATE);
  const [lsChangeNote, setLsChangeNote] = useState('');
  const [editorMode, setEditorMode] = useState<'edit' | 'preview' | 'split'>('split');
  const [savingLesson, setSavingLesson] = useState(false);

  // Version history modal state
  const [historyLesson, setHistoryLesson] = useState<AdminKnowledgeLesson | null>(null);
  const [versions, setVersions] = useState<KnowledgeLessonVersion[]>([]);
  const [loadingVersions, setLoadingVersions] = useState(false);
  const [previewVersionId, setPreviewVersionId] = useState<string | null>(null);
  const [restoringVersionId, setRestoringVersionId] = useState<string | null>(null);

  // Status / Delete action busy state
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadKnowledge = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getAdminKnowledge('all');
      setChapters(data.chapters);
      setLessons(data.lessons);
      setPublishedCounts(data.publishedCounts);
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Không tải được dữ liệu Tổng hợp kiến thức.');
    } finally {
      setLoading(false);
    }
  }, [onError]);

  useEffect(() => {
    void loadKnowledge();
  }, [loadKnowledge]);

  const visibleChapters = chapters.filter(
    (c) => subjectFilter === 'all' || c.subject === subjectFilter,
  );
  const visibleLessons = lessons.filter((l) => {
    if (subjectFilter !== 'all' && l.subject !== subjectFilter) return false;
    if (statusFilter !== 'all' && l.status !== statusFilter) return false;
    return true;
  });

  // ---- Chapter handlers ----
  function openCreateChapter() {
    setEditingChapter(null);
    const defaultSubj: SubjectId = subjectFilter === 'all' ? 'lich-su-12' : subjectFilter;
    setChSubject(defaultSubj);
    setChTitle('');
    setChDesc('');
    setChOrder((chapters.filter((c) => c.subject === defaultSubj).length + 1) * 10);
    setChapterModalOpen(true);
  }

  function openEditChapter(ch: KnowledgeChapter) {
    setEditingChapter(ch);
    setChSubject(ch.subject);
    setChTitle(ch.title);
    setChDesc(ch.description);
    setChOrder(ch.sortOrder);
    setChapterModalOpen(true);
  }

  async function handleSaveChapter(e: FormEvent) {
    e.preventDefault();
    setSavingChapter(true);
    onError(null);
    onNotice(null);
    try {
      if (editingChapter) {
        await api.updateKnowledgeChapter(editingChapter.id, {
          subject: chSubject,
          title: chTitle,
          description: chDesc,
          sortOrder: chOrder,
        });
        onNotice(`Đã cập nhật chương "${chTitle}".`);
      } else {
        await api.createKnowledgeChapter({
          subject: chSubject,
          title: chTitle,
          description: chDesc,
          sortOrder: chOrder,
        });
        onNotice(`Đã tạo chương mới "${chTitle}".`);
      }
      setChapterModalOpen(false);
      await loadKnowledge();
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Lưu chương thất bại.');
    } finally {
      setSavingChapter(false);
    }
  }

  async function handleDeleteChapter(ch: KnowledgeChapter) {
    if (!window.confirm(`Xóa chương "${ch.title}"? (Chỉ xóa được khi chương không còn bài học.)`)) {
      return;
    }
    setBusyId(ch.id);
    onError(null);
    onNotice(null);
    try {
      await api.deleteKnowledgeChapter(ch.id);
      onNotice(`Đã xóa chương "${ch.title}".`);
      await loadKnowledge();
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Không thể xóa chương.');
    } finally {
      setBusyId(null);
    }
  }

  // ---- Lesson handlers ----
  function openCreateLesson(preferredChapter?: KnowledgeChapter) {
    const subj: SubjectId =
      preferredChapter?.subject ?? (subjectFilter === 'all' ? 'lich-su-12' : subjectFilter);
    const subjChapters = chapters.filter((c) => c.subject === subj);
    const chapterId = preferredChapter?.id ?? subjChapters[0]?.id ?? '';
    setEditingLesson(null);
    setLsSubject(subj);
    setLsChapterId(chapterId);
    setLsLessonKey('');
    setLsTitle('');
    setLsSummary('');
    setLsImportance('trong_tam');
    setLsSourceNote('');
    setLsSortOrder((lessons.filter((l) => l.chapterId === chapterId).length + 1) * 10);
    setLsContentMd(DEFAULT_TEMPLATE);
    setLsChangeNote('Tạo bài học mới');
    setEditorMode('split');
    setLessonModalOpen(true);
  }

  function openEditLesson(ls: AdminKnowledgeLesson) {
    setEditingLesson(ls);
    setLsSubject(ls.subject);
    setLsChapterId(ls.chapterId);
    setLsLessonKey(ls.lessonKey ?? '');
    setLsTitle(ls.title);
    setLsSummary(ls.summary);
    setLsImportance(ls.importance);
    setLsSourceNote(ls.sourceNote);
    setLsSortOrder(ls.sortOrder);
    setLsContentMd(ls.contentMd);
    setLsChangeNote('');
    setEditorMode('split');
    setLessonModalOpen(true);
  }

  function insertSnippet(snippet: string) {
    setLsContentMd((prev) => `${prev}${prev.endsWith('\n') ? '' : '\n'}${snippet}`);
  }

  async function handleSaveLesson(e: FormEvent) {
    e.preventDefault();
    setSavingLesson(true);
    onError(null);
    onNotice(null);
    try {
      if (editingLesson) {
        const res = await api.updateKnowledgeLesson(editingLesson.id, {
          subject: editingLesson.subject,
          chapterId: lsChapterId,
          lessonKey: (lsLessonKey || null) as LessonId | null,
          title: lsTitle,
          summary: lsSummary,
          importance: lsImportance,
          sourceNote: lsSourceNote,
          sortOrder: lsSortOrder,
          contentMd: lsContentMd,
          changeNote: lsChangeNote,
        });
        onNotice(
          res.lesson.isPublished && res.lesson.hasUnpublishedChanges
            ? `Đã lưu bản nháp v${res.lesson.currentVersion} cho "${res.lesson.title}". Bản đang công khai (v${res.lesson.publishedVersion}) vẫn giữ nguyên cho học sinh cho đến khi bạn bấm Đăng công khai.`
            : `Đã lưu bản nháp v${res.lesson.currentVersion} cho "${res.lesson.title}".`,
        );
      } else {
        const res = await api.createKnowledgeLesson({
          subject: lsSubject,
          chapterId: lsChapterId,
          lessonKey: (lsLessonKey || null) as LessonId | null,
          title: lsTitle,
          summary: lsSummary,
          importance: lsImportance,
          sourceNote: lsSourceNote,
          sortOrder: lsSortOrder,
          contentMd: lsContentMd,
          status: 'draft',
          changeNote: lsChangeNote || 'Tạo bản nháp bài học mới',
        });
        onNotice(`Đã tạo bài học mới "${res.lesson.title}" ở trạng thái Bản nháp (Draft).`);
      }
      setLessonModalOpen(false);
      await loadKnowledge();
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Lưu bài học thất bại.');
    } finally {
      setSavingLesson(false);
    }
  }

  async function handleStatusChange(
    ls: AdminKnowledgeLesson,
    nextStatus: KnowledgeStatus,
    unpublish = false,
  ) {
    setBusyId(ls.id);
    onError(null);
    onNotice(null);
    try {
      const res = await api.changeKnowledgeLessonStatus(ls.id, {
        status: nextStatus,
        unpublish,
      });
      if (nextStatus === 'published') {
        onNotice(`Đã đăng công khai "${res.lesson.title}" (v${res.lesson.publishedVersion}) cho học sinh.`);
      } else if (nextStatus === 'reviewed') {
        onNotice(`Đã chuyển "${res.lesson.title}" sang trạng thái Đã rà soát (Reviewed).`);
      } else {
        onNotice(
          unpublish
            ? `Đã gỡ công khai và chuyển "${res.lesson.title}" về Bản nháp (Draft).`
            : `Đã chuyển "${res.lesson.title}" sang trạng thái Bản nháp (Draft).`,
        );
      }
      await loadKnowledge();
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Không thể đổi trạng thái bài học.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleMoveLesson(chapterLessons: AdminKnowledgeLesson[], idx: number, dir: -1 | 1) {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= chapterLessons.length) return;
    const reordered = [...chapterLessons];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);
    const items = reordered.map((l, i) => ({
      id: l.id,
      sortOrder: (i + 1) * 10,
      chapterId: l.chapterId,
    }));
    setBusyId(moved.id);
    onError(null);
    try {
      await api.reorderKnowledgeLessons(items);
      await loadKnowledge();
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Sắp xếp thứ tự thất bại.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteLesson(ls: AdminKnowledgeLesson) {
    if (
      !window.confirm(
        `Bạn có chắc muốn xóa vĩnh viễn bài học "${ls.title}" cùng toàn bộ lịch sử phiên bản của bài này không? (Không ảnh hưởng ngân hàng câu hỏi và bảng xếp hạng.)`,
      )
    ) {
      return;
    }
    setBusyId(ls.id);
    onError(null);
    onNotice(null);
    try {
      await api.deleteKnowledgeLesson(ls.id);
      onNotice(`Đã xóa bài học "${ls.title}".`);
      await loadKnowledge();
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Xóa bài học thất bại.');
    } finally {
      setBusyId(null);
    }
  }

  // ---- Version history handlers ----
  async function openHistory(ls: AdminKnowledgeLesson) {
    setHistoryLesson(ls);
    setVersions([]);
    setPreviewVersionId(null);
    setLoadingVersions(true);
    try {
      const data = await api.getKnowledgeLessonVersions(ls.id);
      setVersions(data.versions);
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Không tải được lịch sử phiên bản.');
    } finally {
      setLoadingVersions(false);
    }
  }

  async function handleRestoreVersion(version: KnowledgeLessonVersion) {
    if (!historyLesson) return;
    if (
      !window.confirm(
        `Khôi phục nội dung phiên bản v${version.versionNumber} vào Bản nháp mới cho bài "${historyLesson.title}"? (Nội dung đang công khai sẽ không bị ghi đè cho đến khi bạn bấm Đăng công khai.)`,
      )
    ) {
      return;
    }
    setRestoringVersionId(version.versionId);
    onError(null);
    onNotice(null);
    try {
      const res = await api.restoreKnowledgeLessonVersion(historyLesson.id, version.versionId);
      onNotice(
        `Đã khôi phục nội dung từ v${version.versionNumber} thành bản nháp v${res.lesson.currentVersion}. Bạn có thể xem lại rồi bấm Đăng công khai.`,
      );
      setHistoryLesson(res.lesson);
      const refreshed = await api.getKnowledgeLessonVersions(historyLesson.id);
      setVersions(refreshed.versions);
      await loadKnowledge();
    } catch (err) {
      onError(err instanceof ApiError ? err.message : 'Khôi phục phiên bản thất bại.');
    } finally {
      setRestoringVersionId(null);
    }
  }

  const editorChapters = chapters.filter((c) => c.subject === lsSubject);
  const editorQuizLessons = getLessonsBySubject(lsSubject);

  const countDraft = lessons.filter(
    (l) => (subjectFilter === 'all' || l.subject === subjectFilter) && l.status === 'draft',
  ).length;
  const countReviewed = lessons.filter(
    (l) => (subjectFilter === 'all' || l.subject === subjectFilter) && l.status === 'reviewed',
  ).length;
  const countPublished = lessons.filter(
    (l) => (subjectFilter === 'all' || l.subject === subjectFilter) && l.status === 'published',
  ).length;

  return (
    <div className="mt-5 space-y-5">
      {/* Top Subject & Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-slate-500">Môn học:</span>
          {(['lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12', 'all'] as const).map((subj) => {
            const label =
              subj === 'all'
                ? `Tất cả (${publishedCounts['lich-su-12'] + publishedCounts['dia-ly-12'] + (publishedCounts['hoa-hoc-12'] ?? 0) + (publishedCounts['sinh-hoc-12'] ?? 0)} công khai)`
                : `${SUBJECT_MAP[subj].name} (${publishedCounts[subj] ?? 0} công khai)`;
            return (
              <button
                key={subj}
                type="button"
                onClick={() => setSubjectFilter(subj)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                  subjectFilter === subj
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openCreateChapter}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm"
          >
            <FolderPlus className="h-4 w-4 text-accent" />
            Tạo chương
          </button>
          <button
            type="button"
            onClick={() => openCreateLesson()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-hover sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            Thêm bài học
          </button>
        </div>
      </div>

      {/* Status Filter Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: `Tất cả (${countDraft + countReviewed + countPublished})` },
              { id: 'published', label: `Published (${countPublished})` },
              { id: 'reviewed', label: `Reviewed (${countReviewed})` },
              { id: 'draft', label: `Draft (${countDraft})` },
            ] as Array<{ id: KnowledgeStatus | 'all'; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStatusFilter(item.id)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                statusFilter === item.id
                  ? 'border-accent bg-accent-light text-accent'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500">
          Chỉ bài ở trạng thái <strong>Published</strong> mới hiển thị cho học sinh. Sửa bài đã đăng
          sẽ tự tạo bản nháp mới không ghi đè bản công khai.
        </p>
      </div>

      {/* Chapters & Lessons List */}
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Đang tải danh sách chương và bài học...
        </div>
      ) : visibleChapters.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Chưa có chương/chủ đề nào cho bộ lọc này. Nhấn <strong>Tạo chương</strong> để bắt đầu.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleChapters.map((chapter) => {
            const chapterLessons = visibleLessons.filter((l) => l.chapterId === chapter.id);
            const allChapterLessons = lessons.filter((l) => l.chapterId === chapter.id);
            return (
              <section
                key={chapter.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-3.5 sm:px-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-accent">
                        {SUBJECT_MAP[chapter.subject].name}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Thứ tự: {chapter.sortOrder} · {allChapterLessons.length} bài
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                      {chapter.title}
                    </h3>
                    {chapter.description && (
                      <p className="mt-0.5 text-xs text-slate-600">{chapter.description}</p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openCreateLesson(chapter)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-accent hover:bg-blue-50"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Thêm bài
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditChapter(chapter)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
                      title="Sửa chương"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={busyId === chapter.id}
                      onClick={() => handleDeleteChapter(chapter)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-50"
                      title="Xóa chương"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {chapterLessons.length === 0 ? (
                  <div className="px-4 py-5 text-center text-xs text-slate-500">
                    Không có bài học nào khớp bộ lọc trạng thái trong chương này.
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {chapterLessons.map((ls, idx) => {
                      const busy = busyId === ls.id;
                      return (
                        <li
                          key={ls.id}
                          className="flex flex-col gap-3 px-4 py-4 hover:bg-slate-50/50 sm:flex-row sm:items-start sm:justify-between sm:px-5"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${statusBadgeClass(
                                  ls.status,
                                )}`}
                              >
                                {KNOWLEDGE_STATUS_LABELS[ls.status]}
                              </span>
                              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                                {KNOWLEDGE_IMPORTANCE_LABELS[ls.importance]}
                              </span>
                              <span className="text-[11px] text-slate-500">
                                v{ls.currentVersion}
                                {ls.isPublished ? ` · Công khai: v${ls.publishedVersion}` : ' · Chưa công khai'}
                              </span>
                              {ls.hasUnpublishedChanges && (
                                <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                                  Có bản nháp chưa đăng
                                </span>
                              )}
                              {ls.lessonKey && (
                                <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-accent">
                                  Quiz: {ls.lessonKey} ({ls.questionCounts.total} câu)
                                </span>
                              )}
                            </div>

                            <h4 className="mt-1.5 text-sm font-bold text-slate-900 sm:text-base">
                              {ls.title}
                            </h4>
                            {ls.summary && (
                              <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                                {ls.summary}
                              </p>
                            )}
                            <p className="mt-1 text-[11px] text-slate-400">
                              Cập nhật: {formatDateTime(ls.updatedAt)}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                            {/* Reorder arrows (when unfiltered by status) */}
                            {statusFilter === 'all' && (
                              <div className="mr-1 inline-flex rounded-lg border border-slate-200 bg-white">
                                <button
                                  type="button"
                                  disabled={busy || idx === 0}
                                  onClick={() => handleMoveLesson(chapterLessons, idx, -1)}
                                  className="p-1.5 text-slate-500 hover:bg-slate-50 disabled:opacity-30"
                                  title="Đưa lên trên"
                                >
                                  <ArrowUp className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={busy || idx === chapterLessons.length - 1}
                                  onClick={() => handleMoveLesson(chapterLessons, idx, 1)}
                                  className="border-l border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 disabled:opacity-30"
                                  title="Đưa xuống dưới"
                                >
                                  <ArrowDown className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            )}

                            <button
                              type="button"
                              onClick={() => openEditLesson(ls)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              Sửa
                            </button>

                            <button
                              type="button"
                              onClick={() => openHistory(ls)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              <History className="h-3.5 w-3.5" />
                              Phiên bản
                            </button>

                            {ls.status === 'draft' && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleStatusChange(ls, 'reviewed')}
                                className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Đánh dấu Reviewed
                              </button>
                            )}

                            {(ls.status !== 'published' || ls.hasUnpublishedChanges) && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleStatusChange(ls, 'published')}
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                              >
                                <Send className="h-3.5 w-3.5" />
                                Đăng công khai
                              </button>
                            )}

                            {ls.isPublished && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleStatusChange(ls, 'draft', true)}
                                className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-50"
                              >
                                Gỡ công khai
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleDeleteLesson(ls)}
                              className="rounded-lg border border-slate-200 bg-white p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-50"
                              title="Xóa bài học"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* ==================== CHAPTER MODAL ==================== */}
      {chapterModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-lg sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                {editingChapter ? 'Chỉnh sửa chương / chủ đề' : 'Tạo chương / chủ đề mới'}
              </h3>
              <button
                type="button"
                onClick={() => setChapterModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveChapter} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Môn học</label>
                <select
                  value={chSubject}
                  disabled={Boolean(editingChapter)}
                  onChange={(e) => setChSubject(e.target.value as SubjectId)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
                >
                  <option value="lich-su-12">Lịch sử 12</option>
                  <option value="dia-ly-12">Địa lí 12</option>
                  <option value="hoa-hoc-12">Hóa học 12</option>
                  <option value="sinh-hoc-12">Sinh học 12</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Tên chương / chủ đề</label>
                <input
                  type="text"
                  required
                  value={chTitle}
                  onChange={(e) => setChTitle(e.target.value)}
                  placeholder="Ví dụ: Chuyên đề 4: Địa lí ngành dịch vụ"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Mô tả ngắn</label>
                <textarea
                  rows={2}
                  value={chDesc}
                  onChange={(e) => setChDesc(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Thứ tự hiển thị</label>
                <input
                  type="number"
                  min={0}
                  value={chOrder}
                  onChange={(e) => setChOrder(Number(e.target.value))}
                  className="mt-1 w-28 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setChapterModalOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={savingChapter}
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                >
                  {savingChapter ? 'Đang lưu...' : 'Lưu chương'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== LESSON MARKDOWN EDITOR MODAL ==================== */}
      {lessonModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {editingLesson
                    ? `Soạn thảo bài học (v${editingLesson.currentVersion} → v${editingLesson.currentVersion + 1})`
                    : 'Thêm bài học mới (Bản nháp)'}
                </h3>
                {editingLesson?.isPublished && (
                  <p className="mt-0.5 text-xs text-amber-800">
                    Bài này đang công khai (v{editingLesson.publishedVersion}). Khi lưu chỉnh sửa,
                    hệ thống tạo phiên bản <strong>Bản nháp (Draft)</strong> mới và{' '}
                    <strong>KHÔNG ghi đè</strong> nội dung học sinh đang xem.
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLessonModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLesson} className="flex min-h-0 flex-1 flex-col overflow-y-auto p-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Môn học</label>
                  <select
                    value={lsSubject}
                    disabled={Boolean(editingLesson)}
                    onChange={(e) => {
                      const next = e.target.value as SubjectId;
                      setLsSubject(next);
                      const firstCh = chapters.find((c) => c.subject === next);
                      setLsChapterId(firstCh?.id ?? '');
                      setLsLessonKey('');
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
                  >
                    <option value="lich-su-12">Lịch sử 12</option>
                    <option value="dia-ly-12">Địa lí 12</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">Chương / Chủ đề</label>
                  <select
                    required
                    value={lsChapterId}
                    onChange={(e) => setLsChapterId(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="">-- Chọn chương --</option>
                    {editorChapters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Liên kết bài luyện tập (Quiz)
                  </label>
                  <select
                    value={lsLessonKey}
                    onChange={(e) => setLsLessonKey(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="">-- Không liên kết quiz --</option>
                    {editorQuizLessons.map((ql) => (
                      <option key={ql.id} value={ql.id}>
                        {ql.shortLabel} ({ql.id})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700">Tiêu đề bài học</label>
                  <input
                    type="text"
                    required
                    value={lsTitle}
                    onChange={(e) => setLsTitle(e.target.value)}
                    placeholder="Ví dụ: Bài 7: Cuộc kháng chiến chống thực dân Pháp (1945 – 1954)"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Mức độ phạm vi</label>
                  <select
                    value={lsImportance}
                    onChange={(e) => setLsImportance(e.target.value as KnowledgeImportance)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="trong_tam">Trọng tâm</option>
                    <option value="kien_thuc_nen">Kiến thức nền</option>
                    <option value="mo_rong">Mở rộng</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Thứ tự</label>
                  <input
                    type="number"
                    min={0}
                    value={lsSortOrder}
                    onChange={(e) => setLsSortOrder(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Tóm tắt ngắn</label>
                  <input
                    type="text"
                    value={lsSummary}
                    onChange={(e) => setLsSummary(e.target.value)}
                    placeholder="Tóm tắt 1–2 dòng hiển thị ngoài danh sách..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Ghi chú nguồn đối chiếu (SGK / Đề cương / Số liệu)
                  </label>
                  <input
                    type="text"
                    value={lsSourceNote}
                    onChange={(e) => setLsSourceNote(e.target.value)}
                    placeholder="Ghi rõ nguồn đề cương, SGK hoặc niên giám thống kê..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Markdown Editor Toolbar & Mode Switch */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-t-lg border border-b-0 border-slate-300 bg-slate-50 px-3 py-2">
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => insertSnippet('\n## Tiêu đề mục lớn\n')}
                    className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    H2
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet('\n### Mục nhỏ\n')}
                    className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    H3
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet(' **từ khóa đậm** ')}
                    className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    B
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet('\n- Ý 1\n- Ý 2\n')}
                    className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Danh sách
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertSnippet('\n| Cột 1 | Cột 2 |\n|---|---|\n| Nội dung A | Nội dung B |\n')
                    }
                    className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    + Bảng
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet('\n> **Dễ nhầm:** Nội dung cần lưu ý...\n')}
                    className="rounded border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800 hover:bg-amber-100"
                  >
                    + Dễ nhầm
                  </button>
                </div>

                <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5 text-xs font-semibold">
                  {(
                    [
                      { id: 'edit', label: 'Soạn thảo' },
                      { id: 'split', label: 'Chia đôi' },
                      { id: 'preview', label: 'Xem trước' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setEditorMode(m.id)}
                      className={`rounded px-2.5 py-1 ${
                        editorMode === m.id ? 'bg-accent text-white' : 'text-slate-600'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`grid min-h-[280px] rounded-b-lg border border-slate-300 ${
                  editorMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {editorMode !== 'preview' && (
                  <textarea
                    required
                    value={lsContentMd}
                    onChange={(e) => setLsContentMd(e.target.value)}
                    rows={14}
                    className={`w-full resize-y p-3.5 font-mono text-xs leading-relaxed text-slate-900 focus:outline-none sm:text-sm ${
                      editorMode === 'split' ? 'border-b border-slate-200 lg:border-r lg:border-b-0' : ''
                    }`}
                  />
                )}
                {editorMode !== 'edit' && (
                  <div className="max-h-[420px] overflow-y-auto bg-white p-4">
                    <div className="mb-2 inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                      <Eye className="h-3 w-3" />
                      Xem trước hiển thị học sinh
                    </div>
                    <MarkdownRenderer content={lsContentMd} />
                  </div>
                )}
              </div>

              <div className="mt-3">
                <label className="block text-xs font-semibold text-slate-700">
                  Ghi chú thay đổi phiên bản (lưu vào lịch sử)
                </label>
                <input
                  type="text"
                  value={lsChangeNote}
                  onChange={(e) => setLsChangeNote(e.target.value)}
                  placeholder="Ví dụ: Bổ sung bảng so sánh 3 chiến dịch lớn..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setLessonModalOpen(false)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={savingLesson}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
                >
                  <BookOpen className="h-4 w-4" />
                  {savingLesson
                    ? 'Đang lưu...'
                    : editingLesson?.isPublished
                      ? 'Lưu thành bản nháp mới'
                      : 'Lưu bản nháp'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== VERSION HISTORY MODAL ==================== */}
      {historyLesson && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Lịch sử phiên bản: {historyLesson.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Phiên bản hiện tại: v{historyLesson.currentVersion}
                  {historyLesson.isPublished
                    ? ` · Đang công khai: v${historyLesson.publishedVersion}`
                    : ' · Chưa công khai'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHistoryLesson(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {loadingVersions ? (
                <p className="py-6 text-center text-sm text-slate-500">Đang tải lịch sử phiên bản...</p>
              ) : versions.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500">Chưa có bản ghi phiên bản nào.</p>
              ) : (
                <div className="space-y-3">
                  {versions.map((ver) => {
                    const isPreviewing = previewVersionId === ver.versionId;
                    return (
                      <div
                        key={ver.versionId}
                        className="rounded-xl border border-slate-200 bg-slate-50/40 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-slate-900">
                              v{ver.versionNumber}
                            </span>
                            <span
                              className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${statusBadgeClass(
                                ver.status,
                              )}`}
                            >
                              {KNOWLEDGE_STATUS_LABELS[ver.status]}
                            </span>
                            <span className="text-xs text-slate-500">
                              {formatDateTime(ver.createdAt)}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewVersionId(isPreviewing ? null : ver.versionId)
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              {isPreviewing ? 'Ẩn nội dung' : 'Xem nội dung'}
                            </button>
                            <button
                              type="button"
                              disabled={restoringVersionId === ver.versionId}
                              onClick={() => handleRestoreVersion(ver)}
                              className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-accent hover:bg-blue-100 disabled:opacity-50"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              Khôi phục
                            </button>
                          </div>
                        </div>

                        <p className="mt-1.5 text-xs font-medium text-slate-800">{ver.title}</p>
                        {ver.changeNote && (
                          <p className="mt-0.5 text-xs text-slate-600">Ghi chú: {ver.changeNote}</p>
                        )}

                        {isPreviewing && (
                          <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4">
                            <MarkdownRenderer content={ver.contentMd} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
