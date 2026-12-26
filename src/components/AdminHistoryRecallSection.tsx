import {
  AlertTriangle,
  BookOpen,
  Brain,
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  HISTORY_DISTRACTOR_LABELS,
  type AdminHistoryEssay,
  type EssayStatus,
  type HistoryDistractorType,
  type HistoryRecallGroup,
  type HistoryRecallOption,
} from '@shared/types';
import { api, ApiError } from '../lib/api';
import { MarkdownRenderer } from './MarkdownRenderer';

interface AdminHistoryRecallSectionProps {
  onNotice: (msg: string | null) => void;
  onError: (msg: string | null) => void;
  onUnauthorized: () => void;
}

const DISTRACTOR_TYPE_KEYS = Object.keys(HISTORY_DISTRACTOR_LABELS) as HistoryDistractorType[];

function auditEssayBeforePublish(essay: AdminHistoryEssay): string[] {
  const issues: string[] = [];
  if (essay.detailedMd.trim().length < 50) issues.push('Bản tự luận chi tiết quá ngắn.');
  if (essay.conciseMd.trim().length < 40) issues.push('Bản tự luận rút gọn quá ngắn.');
  if (essay.comparisonRows.length === 0) issues.push('Thiếu bảng đối chiếu luận điểm.');

  const sourceCodes = new Set(essay.comparisonRows.map((r) => r.code));
  const coveredCodes = new Set<string>();

  for (const g of essay.recallGroups) {
    const correct = g.options.filter((o) => o.isCorrect);
    const distractors = g.options.filter((o) => !o.isCorrect);
    if (correct.length === 0) issues.push(`Nhóm "${g.title}" chưa có ý đúng.`);
    if (distractors.length === 0) issues.push(`Nhóm "${g.title}" chưa có ý gây nhiễu.`);
    for (const o of g.options) {
      if (o.explanation.trim().length < 10) {
        issues.push(`Ý ${o.id} thiếu giải thích chi tiết.`);
      }
      if (o.text.trim().toLowerCase() === o.rephrasedText.trim().toLowerCase()) {
        issues.push(`Ý ${o.id} chưa đổi cách diễn đạt cho chế độ Ôn tập ý sai.`);
      }
      if (o.isCorrect && o.sourcePointCode) {
        coveredCodes.add(o.sourcePointCode);
      }
    }
  }

  for (const code of sourceCodes) {
    if (!coveredCodes.has(code)) {
      issues.push(`Luận điểm gốc ${code} chưa xuất hiện trong ngân hàng Luyện nhớ.`);
    }
  }

  return issues;
}

export function AdminHistoryRecallSection({
  onNotice,
  onError,
  onUnauthorized,
}: AdminHistoryRecallSectionProps) {
  const [essays, setEssays] = useState<AdminHistoryEssay[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    draft: 0,
    recallActive: 0,
    recallConfigured: 0,
  });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const loadingRef = useRef(false);

  // Preview / Review modal
  const [reviewing, setReviewing] = useState<AdminHistoryEssay | null>(null);
  const [reviewTab, setReviewTab] = useState<'detailed' | 'concise' | 'comparison' | 'recall'>(
    'detailed',
  );

  // Full editor modal
  const [editing, setEditing] = useState<AdminHistoryEssay | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDetailedMd, setDraftDetailedMd] = useState('');
  const [draftConciseMd, setDraftConciseMd] = useState('');
  const [draftRecallGroups, setDraftRecallGroups] = useState<HistoryRecallGroup[]>([]);
  const [draftRecallEnabled, setDraftRecallEnabled] = useState(true);
  const [draftStatus, setDraftStatus] = useState<EssayStatus>('draft');
  const [editorTab, setEditorTab] = useState<'versions' | 'recall'>('versions');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setLoadError(null);
    onError(null);
    try {
      const data = await api.getAdminHistoryRecall();
      setEssays(data.essays);
      setStats(data.stats);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        const msg =
          err instanceof ApiError
            ? err.message
            : 'Không thể tải danh sách Tự luận Lịch sử 12 (Câu 3 & Câu 4).';
        setLoadError(msg);
        onError(msg);
      }
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [onError, onUnauthorized]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  function openEditor(essay: AdminHistoryEssay) {
    setEditing(essay);
    setDraftTitle(essay.title);
    setDraftDetailedMd(essay.detailedMd);
    setDraftConciseMd(essay.conciseMd);
    setDraftRecallGroups(structuredClone(essay.recallGroups));
    setDraftRecallEnabled(essay.recallEnabled);
    setDraftStatus(essay.status);
    setEditorTab('versions');
    setFormError(null);
  }

  async function handleTogglePublish(essay: AdminHistoryEssay) {
    if (busyId) return;
    setBusyId(essay.id);
    onError(null);
    onNotice(null);
    const nextStatus: EssayStatus = essay.status === 'published' ? 'draft' : 'published';
    try {
      await api.toggleAdminHistoryRecall(essay.id, { status: nextStatus });
      onNotice(
        nextStatus === 'published'
          ? `Đã kiểm duyệt và xuất bản Câu ${essay.questionNumber} (${essay.id}) cho học sinh.`
          : `Đã chuyển Câu ${essay.questionNumber} (${essay.id}) về bản nháp (ẩn khỏi học sinh).`,
      );
      await loadData();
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

  async function handleToggleRecallEnabled(essay: AdminHistoryEssay) {
    if (busyId) return;
    setBusyId(essay.id);
    onError(null);
    onNotice(null);
    const nextEnabled = !essay.recallEnabled;
    try {
      await api.toggleAdminHistoryRecall(essay.id, { recallEnabled: nextEnabled });
      onNotice(
        nextEnabled
          ? `Đã BẬT chế độ Luyện nhớ tự luận cho Câu ${essay.questionNumber}.`
          : `Đã TẮT chế độ Luyện nhớ tự luận cho Câu ${essay.questionNumber}.`,
      );
      await loadData();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Không thể bật/tắt luyện nhớ.');
      }
    } finally {
      setBusyId(null);
    }
  }

  function updateOption(
    groupIdx: number,
    optIdx: number,
    patch: Partial<HistoryRecallOption>,
  ) {
    setDraftRecallGroups((prev) =>
      prev.map((g, gI) =>
        gI !== groupIdx
          ? g
          : {
              ...g,
              options: g.options.map((o, oI) => (oI !== optIdx ? o : { ...o, ...patch })),
            },
      ),
    );
  }

  function addOptionToGroup(groupIdx: number, isCorrect: boolean) {
    let defaultSourceCode: string | null = null;
    if (isCorrect && editing && editing.comparisonRows.length > 0) {
      const covered = new Set<string>();
      for (const grp of draftRecallGroups) {
        for (const opt of grp.options) {
          if (opt.isCorrect && opt.sourcePointCode) {
            covered.add(opt.sourcePointCode);
          }
        }
      }
      const firstUncovered = editing.comparisonRows.find((r) => !covered.has(r.code));
      defaultSourceCode = firstUncovered?.code ?? editing.comparisonRows[0].code;
    }
    setDraftRecallGroups((prev) =>
      prev.map((g, gI) => {
        if (gI !== groupIdx) return g;
        const suffix = `${isCorrect ? 'O' : 'D'}${Date.now().toString(36).slice(-4).toUpperCase()}`;
        const newOpt: HistoryRecallOption = {
          id: `${g.id}-${suffix}`,
          text: '',
          rephrasedText: '',
          isCorrect,
          sourcePointCode: isCorrect ? defaultSourceCode : null,
          distractorType: isCorrect ? null : 'detail_altered',
          explanation: '',
        };
        return { ...g, options: [...g.options, newOpt] };
      }),
    );
  }

  function removeOptionFromGroup(groupIdx: number, optIdx: number) {
    setDraftRecallGroups((prev) =>
      prev.map((g, gI) =>
        gI !== groupIdx ? g : { ...g, options: g.options.filter((_, i) => i !== optIdx) },
      ),
    );
  }

  async function handleSaveEditor(e: FormEvent) {
    e.preventDefault();
    if (!editing || saving) return;
    const validSourceCodes = new Set(editing.comparisonRows.map((r) => r.code));
    const normalizedGroups: HistoryRecallGroup[] = draftRecallGroups.map((g) => ({
      ...g,
      options: g.options.map((opt) => {
        const cleanedCode =
          opt.isCorrect && typeof opt.sourcePointCode === 'string' && opt.sourcePointCode.trim()
            ? opt.sourcePointCode.trim()
            : null;
        return {
          ...opt,
          sourcePointCode: cleanedCode,
          distractorType: opt.isCorrect ? null : (opt.distractorType ?? 'detail_altered'),
        };
      }),
    }));

    for (const grp of normalizedGroups) {
      for (const opt of grp.options) {
        if (opt.isCorrect && opt.sourcePointCode && !validSourceCodes.has(opt.sourcePointCode)) {
          setFormError(
            `Mã luận điểm gốc "${opt.sourcePointCode}" của ý ${opt.id} không tồn tại trong bảng đối chiếu.`,
          );
          return;
        }
      }
    }

    setSaving(true);
    setFormError(null);
    try {
      await api.updateAdminHistoryRecall(editing.id, {
        title: draftTitle,
        detailedMd: draftDetailedMd,
        conciseMd: draftConciseMd,
        comparisonRows: editing.comparisonRows,
        recallGroups: normalizedGroups,
        recallEnabled: draftRecallEnabled,
        status: draftStatus,
      });
      onNotice(`Đã lưu chỉnh sửa cho Câu ${editing.questionNumber} (${editing.id}).`);
      setEditing(null);
      await loadData();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        setFormError(err instanceof ApiError ? err.message : 'Lưu chỉnh sửa thất bại.');
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-5 space-y-5">
      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Tổng câu tự luận Sử 12</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{stats.total}</p>
          <p className="text-[11px] text-slate-500">Phạm vi: Câu 3 &amp; Câu 4</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Đã xuất bản</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">{stats.published}</p>
          <p className="text-[11px] text-slate-500">Hiển thị cho học sinh</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Bản nháp (chờ duyệt)</p>
          <p className="mt-1 text-2xl font-bold text-amber-700">{stats.draft}</p>
          <p className="text-[11px] text-slate-500">Đang ẩn khỏi học sinh</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Luyện nhớ đang công khai</p>
          <p className="mt-1 text-2xl font-bold text-accent">{stats.recallActive}</p>
          <p className="text-[11px] text-slate-500">
            {stats.recallConfigured > stats.recallActive
              ? `Cấu hình bật: ${stats.recallConfigured}/${stats.total} (${stats.recallConfigured - stats.recallActive} chờ xuất bản)`
              : `Cấu hình bật: ${stats.recallConfigured}/${stats.total} câu`}
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
        <p className="flex items-center gap-1.5 font-bold text-slate-900">
          <ShieldCheck className="h-4 w-4 text-accent" />
          Quy trình kiểm duyệt trước khi xuất bản
        </p>
        <p className="mt-1">
          Nội dung Câu 3 và Câu 4 được khởi tạo ở trạng thái <strong>Bản nháp</strong> (không tự
          động công khai). Quản trị viên nhấn <strong>Kiểm duyệt &amp; Xem trước</strong> để đối
          chiếu bản chi tiết, bản rút gọn, bảng so sánh ý và từng ý đúng/ý nhiễu, chỉnh sửa nếu cần
          rồi nhấn <strong>Xuất bản</strong>.
        </p>
      </section>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Đang tải nội dung Tự luận Lịch sử 12...
        </div>
      ) : loadError && essays.length === 0 ? (
        <section
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50/80 p-6 text-center"
        >
          <AlertTriangle className="mx-auto h-7 w-7 text-red-600" />
          <h3 className="mt-2 text-sm font-bold text-red-900 sm:text-base">
            Không thể tải danh sách Tự luận Lịch sử 12
          </h3>
          <p className="mx-auto mt-1 max-w-lg text-xs text-red-700 sm:text-sm">{loadError}</p>
          <button
            type="button"
            disabled={loading}
            onClick={() => void loadData()}
            className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Thử tải lại
          </button>
        </section>
      ) : essays.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Chưa có dữ liệu Tự luận Lịch sử 12 (Câu 3 và Câu 4).
        </div>
      ) : (
        <div className="space-y-4">
          {essays.map((essay) => {
            const totalCorrect = essay.recallGroups.reduce(
              (s, g) => s + g.options.filter((o) => o.isCorrect).length,
              0,
            );
            const totalDistractors = essay.recallGroups.reduce(
              (s, g) => s + g.options.filter((o) => !o.isCorrect).length,
              0,
            );
            const auditIssues = auditEssayBeforePublish(essay);

            return (
              <article
                key={essay.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-mono font-bold text-slate-900">{essay.id}</span>
                      <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-accent">
                        Câu {essay.questionNumber}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                        {essay.comparisonRows.length} luận điểm gốc
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                        {essay.recallGroups.length} nhóm luyện nhớ ({totalCorrect} ý đúng ·{' '}
                        {totalDistractors} ý nhiễu)
                      </span>
                      {essay.status === 'published' ? (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Đã xuất bản
                        </span>
                      ) : (
                        <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
                          Bản nháp (chờ duyệt)
                        </span>
                      )}
                      <span
                        className={`rounded px-2 py-0.5 font-semibold ${
                          essay.status === 'published' && essay.recallEnabled
                            ? 'bg-blue-50 text-accent'
                            : essay.recallEnabled
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        Luyện nhớ:{' '}
                        {essay.status === 'published' && essay.recallEnabled
                          ? 'Đang công khai'
                          : essay.recallEnabled
                            ? 'Bật sẵn (chờ xuất bản)'
                            : 'Đang tắt'}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{essay.title}</h3>
                    <p className="text-xs text-slate-500">
                      Nguồn: {essay.sourceSection}
                      {essay.reviewedAt
                        ? ` · Đã duyệt lần đầu: ${new Date(essay.reviewedAt).toLocaleString('vi-VN')}`
                        : ' · Chưa xuất bản'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setReviewing(essay);
                        setReviewTab('detailed');
                      }}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-accent" />
                      Kiểm duyệt &amp; Xem trước
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditor(essay)}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Sửa nội dung &amp; các ý
                    </button>
                    <button
                      type="button"
                      disabled={busyId === essay.id}
                      onClick={() => void handleToggleRecallEnabled(essay)}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                      <Brain className="h-3.5 w-3.5 text-accent" />
                      {essay.recallEnabled ? 'Tắt luyện nhớ' : 'Bật luyện nhớ'}
                    </button>
                    <button
                      type="button"
                      disabled={busyId === essay.id}
                      onClick={() => void handleTogglePublish(essay)}
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold disabled:opacity-50 ${
                        essay.status === 'published'
                          ? 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                          : 'bg-emerald-700 text-white hover:bg-emerald-800'
                      }`}
                    >
                      {essay.status === 'published' ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          Chuyển về bản nháp
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          Xuất bản cho học sinh
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Automated quality check badge */}
                {auditIssues.length === 0 ? (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50/80 px-3 py-1.5 text-xs font-medium text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Kiểm tra tự động đạt chuẩn: đủ {essay.comparisonRows.length}/
                    {essay.comparisonRows.length} luận điểm gốc, mọi ý đều có giải thích và bản diễn
                    đạt mới.
                  </p>
                ) : (
                  <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    <p className="flex items-center gap-1.5 font-bold">
                      <AlertTriangle className="h-4 w-4" />
                      Cần rà soát trước khi xuất bản:
                    </p>
                    <ul className="mt-1 list-disc pl-5">
                      {auditIssues.map((msg, i) => (
                        <li key={i}>{msg}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* ==================== REVIEW / PREVIEW MODAL ==================== */}
      {reviewing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Kiểm duyệt &amp; Xem trước – Câu {reviewing.questionNumber} ({reviewing.id})
                </h3>
                <p className="text-xs text-slate-500">{reviewing.title}</p>
              </div>
              <button
                type="button"
                aria-label="Đóng xem trước"
                onClick={() => setReviewing(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold">
              {(
                [
                  ['detailed', 'Bản chi tiết'],
                  ['concise', 'Bản rút gọn'],
                  ['comparison', `Bảng đối chiếu (${reviewing.comparisonRows.length} ý)`],
                  ['recall', `Đáp án & ý nhiễu (${reviewing.recallGroups.length} nhóm)`],
                ] as const
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setReviewTab(tabKey)}
                  className={`rounded-md px-3 py-1.5 ${
                    reviewTab === tabKey
                      ? 'bg-accent text-white'
                      : 'text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {reviewTab === 'detailed' && <MarkdownRenderer content={reviewing.detailedMd} />}
              {reviewTab === 'concise' && <MarkdownRenderer content={reviewing.conciseMd} />}
              {reviewTab === 'comparison' && (
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                        <th className="px-3 py-2 font-semibold">Mã</th>
                        <th className="px-3 py-2 font-semibold">Bản gốc từ cô</th>
                        <th className="px-3 py-2 font-semibold">Bản chi tiết</th>
                        <th className="px-3 py-2 font-semibold">Bản rút gọn</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {reviewing.comparisonRows.map((row) => (
                        <tr key={row.code}>
                          <td className="px-3 py-2 align-top font-mono font-bold text-accent">
                            {row.code}
                          </td>
                          <td className="px-3 py-2 align-top text-slate-800">{row.sourcePoint}</td>
                          <td className="px-3 py-2 align-top text-slate-700">
                            {row.detailedSummary}
                          </td>
                          <td className="px-3 py-2 align-top text-slate-700">
                            {row.conciseSummary}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {reviewTab === 'recall' && (
                <div className="space-y-4">
                  {reviewing.recallGroups.map((g) => {
                    const cCount = g.options.filter((o) => o.isCorrect).length;
                    const dCount = g.options.length - cCount;
                    return (
                      <div key={g.id} className="rounded-xl border border-slate-200 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-slate-900">{g.title}</h4>
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                            {cCount} ý đúng · {dCount} ý nhiễu
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{g.prompt}</p>
                        <p className="mt-0.5 text-xs italic text-slate-500">
                          Diễn đạt ôn tập ý sai: {g.rephrasedPrompt}
                        </p>
                        <div className="mt-3 space-y-2">
                          {g.options.map((opt) => (
                            <div
                              key={opt.id}
                              className={`rounded-lg border p-3 text-xs ${
                                opt.isCorrect
                                  ? 'border-emerald-200 bg-emerald-50/70'
                                  : 'border-red-200 bg-red-50/50'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono font-bold text-slate-700">{opt.id}</span>
                                <span
                                  className={`rounded px-2 py-0.5 font-semibold ${
                                    opt.isCorrect
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-red-100 text-red-800'
                                  }`}
                                >
                                  {opt.isCorrect
                                    ? `Ý ĐÚNG (${opt.sourcePointCode ?? ''})`
                                    : `Ý NHIỄU (${
                                        opt.distractorType
                                          ? HISTORY_DISTRACTOR_LABELS[opt.distractorType]
                                          : 'Nhiễu'
                                      })`}
                                </span>
                              </div>
                              <p className="mt-1 font-medium text-slate-900">{opt.text}</p>
                              <p className="mt-0.5 text-slate-600">
                                <strong>Diễn đạt mới:</strong> {opt.rephrasedText}
                              </p>
                              <p className="mt-1 border-t border-black/5 pt-1 text-slate-700">
                                <strong>Giải thích:</strong> {opt.explanation}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== EDIT MODAL ==================== */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveEditor}
            className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <h3 className="text-base font-bold text-slate-900">
                Chỉnh sửa Câu {editing.questionNumber} ({editing.id})
              </h3>
              <button
                type="button"
                aria-label="Đóng chỉnh sửa"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setEditorTab('versions')}
                  className={`rounded-md px-3 py-1.5 ${
                    editorTab === 'versions'
                      ? 'bg-accent text-white'
                      : 'text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  Bản chi tiết &amp; Bản rút gọn
                </button>
                <button
                  type="button"
                  onClick={() => setEditorTab('recall')}
                  className={`rounded-md px-3 py-1.5 ${
                    editorTab === 'recall'
                      ? 'bg-accent text-white'
                      : 'text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  Danh sách ý đúng &amp; ý gây nhiễu ({draftRecallGroups.length} nhóm)
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-slate-700">
                  <input
                    type="checkbox"
                    checked={draftRecallEnabled}
                    onChange={(e) => setDraftRecallEnabled(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Bật Luyện nhớ tự luận
                </label>
                <select
                  aria-label="Trạng thái xuất bản"
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value as EssayStatus)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                >
                  <option value="draft">Bản nháp (ẩn)</option>
                  <option value="published">Đã xuất bản (công khai)</option>
                </select>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {formError}
                </div>
              )}

              {editorTab === 'versions' ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Tiêu đề câu hỏi
                    </label>
                    <input
                      type="text"
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Bản tự luận chi tiết (Markdown)
                    </label>
                    <textarea
                      rows={11}
                      value={draftDetailedMd}
                      onChange={(e) => setDraftDetailedMd(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs leading-relaxed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Bản tự luận rút gọn (Markdown)
                    </label>
                    <textarea
                      rows={9}
                      value={draftConciseMd}
                      onChange={(e) => setDraftConciseMd(e.target.value)}
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs leading-relaxed"
                    />
                  </div>
                </>
              ) : (
                <div className="space-y-5">
                  {draftRecallGroups.map((group, gIdx) => (
                    <div
                      key={group.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900">
                          {group.id}: {group.title}
                        </h4>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => addOptionToGroup(gIdx, true)}
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                          >
                            <Plus className="h-3 w-3" />
                            Thêm ý đúng
                          </button>
                          <button
                            type="button"
                            onClick={() => addOptionToGroup(gIdx, false)}
                            className="inline-flex items-center gap-1 rounded-md border border-red-300 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800 hover:bg-red-100"
                          >
                            <Plus className="h-3 w-3" />
                            Thêm ý nhiễu
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        {group.options.map((opt, oIdx) => (
                          <div
                            key={opt.id}
                            className={`rounded-lg border bg-white p-3 space-y-2 ${
                              opt.isCorrect ? 'border-emerald-200' : 'border-red-200'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="font-mono font-bold text-slate-700">{opt.id}</span>
                                <select
                                  aria-label={`Loại ý ${opt.id}`}
                                  value={opt.isCorrect ? 'correct' : 'distractor'}
                                  onChange={(e) => {
                                    const nextCorrect = e.target.value === 'correct';
                                    updateOption(gIdx, oIdx, {
                                      isCorrect: nextCorrect,
                                      sourcePointCode: nextCorrect
                                        ? (opt.sourcePointCode ??
                                          editing.comparisonRows[0]?.code ??
                                          null)
                                        : null,
                                      distractorType: nextCorrect
                                        ? null
                                        : (opt.distractorType ?? 'detail_altered'),
                                    });
                                  }}
                                  className="rounded border border-slate-300 px-2 py-0.5 text-xs font-semibold"
                                >
                                  <option value="correct">Ý đúng</option>
                                  <option value="distractor">Ý gây nhiễu</option>
                                </select>
                                {opt.isCorrect ? (
                                  <select
                                    aria-label={`Mã luận điểm gốc ${opt.id}`}
                                    value={opt.sourcePointCode ?? ''}
                                    onChange={(e) =>
                                      updateOption(gIdx, oIdx, {
                                        sourcePointCode: e.target.value.trim() || null,
                                      })
                                    }
                                    className="max-w-[240px] rounded border border-emerald-300 bg-emerald-50/50 px-2 py-0.5 text-xs font-medium text-emerald-950"
                                  >
                                    <option value="">-- Không gắn mã (tương thích cũ) --</option>
                                    {editing.comparisonRows.map((row) => (
                                      <option key={row.code} value={row.code}>
                                        {row.code} ({row.section})
                                      </option>
                                    ))}
                                    {opt.sourcePointCode &&
                                      !editing.comparisonRows.some(
                                        (r) => r.code === opt.sourcePointCode,
                                      ) && (
                                        <option value={opt.sourcePointCode}>
                                          {opt.sourcePointCode} (không có trong bảng đối chiếu)
                                        </option>
                                      )}
                                  </select>
                                ) : (
                                  <select
                                    aria-label={`Phân loại nhiễu ${opt.id}`}
                                    value={opt.distractorType ?? 'detail_altered'}
                                    onChange={(e) =>
                                      updateOption(gIdx, oIdx, {
                                        distractorType: e.target.value as HistoryDistractorType,
                                      })
                                    }
                                    className="rounded border border-slate-300 px-2 py-0.5 text-xs"
                                  >
                                    {DISTRACTOR_TYPE_KEYS.map((k) => (
                                      <option key={k} value={k}>
                                        {HISTORY_DISTRACTOR_LABELS[k]}
                                      </option>
                                    ))}
                                  </select>
                                )}
                              </div>
                              <button
                                type="button"
                                disabled={group.options.length <= 3}
                                onClick={() => removeOptionFromGroup(gIdx, oIdx)}
                                className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-red-700 hover:bg-red-50 disabled:opacity-30"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Xóa ý
                              </button>
                            </div>

                            <div className="grid gap-2 sm:grid-cols-2">
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600">
                                  Nội dung hiển thị (Chế độ 1 &amp; 2)
                                </label>
                                <textarea
                                  rows={2}
                                  value={opt.text}
                                  onChange={(e) =>
                                    updateOption(gIdx, oIdx, { text: e.target.value })
                                  }
                                  required
                                  className="mt-0.5 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600">
                                  Diễn đạt lại (Chế độ 3 – Ôn tập ý sai)
                                </label>
                                <textarea
                                  rows={2}
                                  value={opt.rephrasedText}
                                  onChange={(e) =>
                                    updateOption(gIdx, oIdx, { rephrasedText: e.target.value })
                                  }
                                  required
                                  className="mt-0.5 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600">
                                Giải thích sau khi nộp bài
                              </label>
                              <input
                                type="text"
                                value={opt.explanation}
                                onChange={(e) =>
                                  updateOption(gIdx, oIdx, { explanation: e.target.value })
                                }
                                required
                                className="mt-0.5 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
