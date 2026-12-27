import {
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  BIOLOGY_LESSONS,
  CHEMISTRY_LESSONS,
  DIFFICULTY_LABELS,
  getLessonShortLabel,
  type AdminChemistryEssay,
  type DifficultyLevel,
  type EssayStatus,
  type EssayStep,
  type LessonId,
} from '@shared/types';
import { api, ApiError } from '../lib/api';
import { ChemText } from './ChemTextRenderer';
import { MarkdownRenderer } from './MarkdownRenderer';

interface AdminEssaysSectionProps {
  onNotice: (msg: string | null) => void;
  onError: (msg: string | null) => void;
  onUnauthorized: () => void;
}

function hasMarkdownTable(md: string): boolean {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  for (let i = 0; i < lines.length - 1; i += 1) {
    if (lines[i].includes('|') && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1].trim())) {
      return true;
    }
  }
  return false;
}

const DEFAULT_STEPS_TEMPLATE: EssayStep[] = [
  {
    id: 'step-1',
    title: 'Bước 1: Tính số mol chất ban đầu',
    promptMd: 'Tính số mol chất tham gia từ khối lượng đề cho:',
    type: 'number',
    unit: 'mol',
    formulaHint: 'Sử dụng công thức $n = \\dfrac{m}{M}$.',
    expectedNumber: 0.1,
    tolerance: 0.001,
    displayAnswer: '0,1 mol',
    explanationMd: 'Áp dụng $n = \\dfrac{m}{M} = 0{,}1\\text{ mol}$.',
  },
];

const DEFAULT_BIO_STEPS_TEMPLATE: EssayStep[] = [
  {
    id: 'step-1',
    title: 'Trình bày bài làm tự luận và tự đối chiếu thang điểm',
    promptMd:
      'Nhập câu trả lời tự luận của bạn vào khung bên dưới, sau đó nhấn Đối chiếu đáp án & thang điểm để tự chấm từng tiêu chí.',
    type: 'self_check',
    placeholder: 'Trình bày các luận điểm, công thức hoặc sơ đồ giải của bạn tại đây...',
    formulaHint: 'Nêu đủ các luận điểm chính theo SGK Sinh học 12.',
    rubric: [
      { id: 'r1', label: 'Luận điểm 1', points: 1 },
      { id: 'r2', label: 'Luận điểm 2', points: 1 },
    ],
    displayAnswer: 'Tóm tắt các ý cốt lõi của bài tự luận.',
    explanationMd: 'Ghi chú lưu ý trình bày và lỗi cần tránh.',
  },
];

export function AdminEssaysSection({
  onNotice,
  onError,
  onUnauthorized,
}: AdminEssaysSectionProps) {
  const [subject, setSubject] = useState<'hoa-hoc-12' | 'sinh-hoc-12'>('hoa-hoc-12');
  const subjectLessons = subject === 'sinh-hoc-12' ? BIOLOGY_LESSONS : CHEMISTRY_LESSONS;
  const subjectLabel = subject === 'sinh-hoc-12' ? 'Sinh học 12' : 'Hóa học 12';

  const [essays, setEssays] = useState<AdminChemistryEssay[]>([]);
  const [stats, setStats] = useState({ total: 0, published: 0, draft: 0 });
  const [loading, setLoading] = useState(true);

  const [lessonFilter, setLessonFilter] = useState<LessonId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<EssayStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminChemistryEssay | null>(null);
  const [id, setId] = useState('');
  const [lesson, setLesson] = useState<LessonId>('hoa-bai-8');
  const [examRef, setExamRef] = useState('');
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('thong_hieu');
  const [sortOrder, setSortOrder] = useState(24);
  const [status, setStatus] = useState<EssayStatus>('published');
  const [problemMd, setProblemMd] = useState('');
  const [fullSolutionMd, setFullSolutionMd] = useState('');
  const [stepsJsonText, setStepsJsonText] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const loadEssays = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getAdminEssays({
        subject,
        lesson: lessonFilter,
        status: statusFilter,
        search,
      });
      setEssays(data.essays);
      setStats(data.stats);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Không tải được danh sách bài tự luận.');
      }
    } finally {
      setLoading(false);
    }
  }, [lessonFilter, onError, onUnauthorized, search, statusFilter, subject]);

  useEffect(() => {
    void loadEssays();
  }, [loadEssays]);

  function openCreate() {
    setEditing(null);
    setId('');
    setLesson(subject === 'sinh-hoc-12' ? 'sinh-bai-1' : 'hoa-bai-8');
    setExamRef(
      subject === 'sinh-hoc-12' ? 'Đề cương HKI Sinh 12 – Phần IV' : 'Đề bổ sung – Phần IV',
    );
    setTitle('');
    setDifficulty('thong_hieu');
    setSortOrder(essays.length + 1);
    setStatus('published');
    setProblemMd('');
    setFullSolutionMd('');
    setStepsJsonText(
      JSON.stringify(
        subject === 'sinh-hoc-12' ? DEFAULT_BIO_STEPS_TEMPLATE : DEFAULT_STEPS_TEMPLATE,
        null,
        2,
      ),
    );
    setPreviewMode(false);
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(item: AdminChemistryEssay) {
    setEditing(item);
    setId(item.id);
    setLesson(item.lesson);
    setExamRef(item.examRef);
    setTitle(item.title);
    setDifficulty(item.difficulty);
    setSortOrder(item.sortOrder);
    setStatus(item.status);
    setProblemMd(item.problemMd);
    setFullSolutionMd(item.fullSolutionMd);
    setStepsJsonText(JSON.stringify(item.steps, null, 2));
    setPreviewMode(false);
    setFormError(null);
    setModalOpen(true);
  }

  async function handleToggleStatus(item: AdminChemistryEssay) {
    setBusyId(item.id);
    onError(null);
    onNotice(null);
    const nextStatus: EssayStatus = item.status === 'published' ? 'draft' : 'published';
    try {
      await api.updateAdminEssay(item.id, {
        subject: item.subject,
        lesson: item.lesson,
        examRef: item.examRef,
        title: item.title,
        problemMd: item.problemMd,
        media: item.media,
        steps: item.steps,
        fullSolutionMd: item.fullSolutionMd,
        difficulty: item.difficulty,
        sortOrder: item.sortOrder,
        status: nextStatus,
      });
      onNotice(
        nextStatus === 'published'
          ? `Đã công khai bài tự luận ${item.id}.`
          : `Đã tạm ẩn bài tự luận ${item.id} (chuyển về Bản nháp).`,
      );
      await loadEssays();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Cập nhật trạng thái thất bại.');
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(essayId: string) {
    setBusyId(essayId);
    onError(null);
    onNotice(null);
    try {
      await api.deleteAdminEssay(essayId);
      setDeletingId(null);
      onNotice(`Đã xóa bài tự luận ${essayId}.`);
      await loadEssays();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Xóa bài tự luận thất bại.');
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    let parsedSteps: unknown;
    try {
      parsedSteps = JSON.parse(stepsJsonText);
      if (!Array.isArray(parsedSteps) || parsedSteps.length === 0) {
        setFormError('Danh sách các bước (steps JSON) phải là mảng có ít nhất 1 bước.');
        return;
      }
    } catch {
      setFormError('Định dạng JSON của các bước (steps) chưa hợp lệ. Vui lòng kiểm tra dấu ngoặc.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...(id.trim() ? { id: id.trim() } : {}),
        subject: editing ? editing.subject : subject,
        lesson,
        examRef: examRef.trim(),
        title: title.trim(),
        problemMd: problemMd.trim(),
        media: editing?.media ?? [],
        steps: parsedSteps,
        fullSolutionMd: fullSolutionMd.trim(),
        difficulty,
        sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
        status,
      };
      if (editing) {
        await api.updateAdminEssay(editing.id, payload);
        onNotice(`Đã cập nhật bài tự luận ${editing.id}.`);
      } else {
        await api.createAdminEssay(payload);
        onNotice('Đã thêm bài tự luận mới.');
      }
      setModalOpen(false);
      await loadEssays();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        setFormError(err instanceof ApiError ? err.message : 'Lưu bài tự luận thất bại.');
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-5 space-y-5">
      {/* Subject Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-slate-500">Môn tự luận:</span>
          {(
            [
              { id: 'hoa-hoc-12', label: 'Hóa học 12 (từng bước)' },
              { id: 'sinh-hoc-12', label: 'Sinh học 12 (tự đối chiếu)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSubject(item.id);
                setLessonFilter('all');
                setStatusFilter('all');
                setSearch('');
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                subject === item.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500">
          Dữ liệu tự luận Hóa học 12, Sinh học 12 và Lịch sử 12 hoàn toàn tách biệt.
        </span>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Tổng bài tự luận {subjectLabel}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{stats.total}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Đang công khai</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">{stats.published}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Bản nháp (đang ẩn)</p>
          <p className="mt-1 text-2xl font-bold text-amber-700">{stats.draft}</p>
        </div>
      </div>

      {/* Filters & Add */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-accent" />
            <h2 className="text-sm font-bold text-slate-900 sm:text-base">
              Quản lý Tự luận ({subjectLabel})
            </h2>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-hover sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            Thêm bài tự luận
          </button>
        </div>

        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-4">
          <div className="relative sm:col-span-2">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo ID, tiêu đề, mã đề..."
              className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm"
            />
          </div>

          <select
            aria-label="Lọc bài học tự luận"
            value={lessonFilter}
            onChange={(e) => setLessonFilter(e.target.value as LessonId | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="all">Tất cả bài học</option>
            {subjectLessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.shortLabel}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc trạng thái tự luận"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as EssayStatus | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="published">Đang công khai</option>
            <option value="draft">Bản nháp (ẩn)</option>
          </select>
        </div>
      </section>

      {/* List */}
      <section className="space-y-3">
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Đang tải danh sách bài tự luận...
          </div>
        ) : essays.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Không có bài tự luận nào khớp bộ lọc.
          </div>
        ) : (
          essays.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-mono font-bold text-slate-900">{item.id}</span>
                  <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-accent">
                    {item.examRef}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                    {getLessonShortLabel(item.lesson)}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                    {DIFFICULTY_LABELS[item.difficulty]}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                    {item.steps.length} bước
                  </span>
                  {item.status === 'published' ? (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Công khai
                    </span>
                  ) : (
                    <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
                      Bản nháp (ẩn)
                    </span>
                  )}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => handleToggleStatus(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {item.status === 'published' ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Ẩn
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5 text-emerald-600" />
                        Công khai
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Sửa
                  </button>
                  {deletingId === item.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleDelete(item.id)}
                        className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                      >
                        Xác nhận xóa
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingId(null)}
                        className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-600"
                      >
                        Hủy
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeletingId(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Xóa
                    </button>
                  )}
                </div>
              </div>

              <h3 className="mt-2.5 text-sm font-bold text-slate-900">
                <ChemText text={item.title} preserveLineBreaks={false} />
              </h3>
              {hasMarkdownTable(item.problemMd) ? (
                <div className="mt-1.5 text-xs text-slate-600 [&_div.my-4]:my-2 [&_p]:my-1 [&_p]:text-xs [&_table]:min-w-0 [&_table]:text-xs [&_td]:px-2.5 [&_td]:py-1.5 [&_th]:px-2.5 [&_th]:py-1.5">
                  <MarkdownRenderer content={item.problemMd} />
                </div>
              ) : (
                <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                  <ChemText text={item.problemMd} preserveLineBreaks={false} />
                </p>
              )}
            </article>
          ))
        )}
      </section>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <h3 className="text-base font-bold text-slate-900">
                {editing ? `Chỉnh sửa bài tự luận (${editing.id})` : 'Thêm bài tự luận Hóa 12'}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewMode((v) => !v)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {previewMode ? 'Quay lại soạn thảo' : 'Xem trước KaTeX'}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {previewMode ? (
              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Đề bài</p>
                  <div className="mt-1 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <MarkdownRenderer content={problemMd} />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Lời giải hoàn chỉnh</p>
                  <div className="mt-1 rounded-lg border border-slate-200 bg-white p-4">
                    <MarkdownRenderer content={fullSolutionMd} />
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave} className="flex-1 space-y-4 overflow-y-auto p-5">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Mã bài (tùy chọn)
                    </label>
                    <input
                      type="text"
                      value={id}
                      disabled={Boolean(editing)}
                      onChange={(e) => setId(e.target.value)}
                      placeholder={
                        subject === 'sinh-hoc-12' ? 'VD: SH12-TL-B01-03' : 'VD: HH12-TL-D5-1A'
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Bài học</label>
                    <select
                      value={lesson}
                      onChange={(e) => setLesson(e.target.value as LessonId)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {subjectLessons.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.shortLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Nguồn / Đề</label>
                    <input
                      type="text"
                      required
                      value={examRef}
                      onChange={(e) => setExamRef(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Mức độ</label>
                    <select
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="nhan_biet">Nhận biết</option>
                      <option value="thong_hieu">Thông hiểu</option>
                      <option value="van_dung">Vận dụng</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Thứ tự</label>
                    <input
                      type="number"
                      min={0}
                      value={sortOrder}
                      onChange={(e) => setSortOrder(Number(e.target.value))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Trạng thái</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as EssayStatus)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="published">Công khai</option>
                      <option value="draft">Bản nháp (ẩn)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">Tiêu đề bài *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Nội dung đề bài (hỗ trợ Markdown & KaTeX $...$) *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={problemMd}
                    onChange={(e) => setProblemMd(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Cấu hình các bước tương tác (JSON array: number / coefficients / text /
                    multi_select) *
                  </label>
                  <textarea
                    rows={8}
                    required
                    value={stepsJsonText}
                    onChange={(e) => setStepsJsonText(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Lời giải hoàn chỉnh & lỗi thường gặp (Markdown & KaTeX) *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={fullSolutionMd}
                    onChange={(e) => setFullSolutionMd(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                  />
                </div>

                {formError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                    {formError}
                  </div>
                )}

                <div className="flex justify-end gap-2 border-t border-slate-200 pt-3">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => setModalOpen(false)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
                  >
                    {saving ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Tạo bài tự luận'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
