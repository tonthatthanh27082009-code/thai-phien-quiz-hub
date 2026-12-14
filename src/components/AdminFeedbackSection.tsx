import {
  Clock,
  ExternalLink,
  Eye,
  Link2,
  MessageSquareText,
  Search,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  FEEDBACK_CATEGORIES,
  FEEDBACK_CATEGORY_LABELS,
  FEEDBACK_STATUS_LABELS,
  FEEDBACK_STATUSES,
  FEEDBACK_SUBJECT_LABELS,
  FEEDBACK_SUBJECTS,
  validateGoogleDriveUrl,
  type AdminFeedbackStats,
  type FeedbackCategory,
  type FeedbackItem,
  type FeedbackStatus,
  type FeedbackSubject,
} from '@shared/types';
import { api, ApiError } from '../lib/api';
import { formatDateTime } from '../lib/format';

interface AdminFeedbackSectionProps {
  onNotice: (msg: string | null) => void;
  onError: (msg: string | null) => void;
  onUnauthorized: () => void;
  onStatsChange: (stats: AdminFeedbackStats) => void;
}

function getSafeDriveUrl(raw: string | null): string | null {
  if (!raw) return null;
  const check = validateGoogleDriveUrl(raw);
  return check.valid ? check.normalized : null;
}

function statusBadgeClass(status: FeedbackStatus): string {
  switch (status) {
    case 'new':
      return 'border-blue-300 bg-blue-100 text-blue-900 font-bold';
    case 'reviewing':
      return 'border-amber-200 bg-amber-50 text-amber-800 font-semibold';
    case 'accepted':
      return 'border-indigo-200 bg-indigo-50 text-indigo-800 font-semibold';
    case 'resolved':
      return 'border-green-200 bg-green-50 text-green-800 font-semibold';
    case 'rejected':
      return 'border-slate-300 bg-slate-100 text-slate-600 font-semibold';
  }
}

export function AdminFeedbackSection({
  onNotice,
  onError,
  onUnauthorized,
  onStatsChange,
}: AdminFeedbackSectionProps) {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [stats, setStats] = useState<AdminFeedbackStats>({
    total: 0,
    newCount: 0,
    reviewingCount: 0,
    acceptedCount: 0,
    resolvedCount: 0,
    rejectedCount: 0,
  });
  const [loading, setLoading] = useState(true);

  // Filters
  const [subjectFilter, setSubjectFilter] = useState<FeedbackSubject | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<FeedbackCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<FeedbackStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & busy states
  const [detailItem, setDetailItem] = useState<FeedbackItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FeedbackItem | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadFeedback = useCallback(async () => {
    setLoading(true);
    onError(null);
    try {
      const res = await api.getAdminFeedback({
        subject: subjectFilter,
        category: categoryFilter,
        status: statusFilter,
        search: searchQuery,
      });
      setItems(res.items);
      setStats(res.stats);
      onStatsChange(res.stats);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(
          err instanceof ApiError ? err.message : 'Không thể tải danh sách đóng góp từ học sinh.',
        );
      }
    } finally {
      setLoading(false);
    }
  }, [
    categoryFilter,
    onError,
    onStatsChange,
    onUnauthorized,
    searchQuery,
    statusFilter,
    subjectFilter,
  ]);

  useEffect(() => {
    void loadFeedback();
  }, [loadFeedback]);

  useEffect(() => {
    if (!detailItem && !deleteTarget) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (deleteTarget && !deleting) {
        setDeleteTarget(null);
      } else if (detailItem) {
        setDetailItem(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleteTarget, deleting, detailItem]);

  async function handleStatusChange(item: FeedbackItem, nextStatus: FeedbackStatus) {
    if (item.status === nextStatus) return;
    setUpdatingId(item.id);
    onError(null);
    onNotice(null);
    try {
      const res = await api.updateAdminFeedbackStatus(item.id, nextStatus);
      setStats(res.stats);
      onStatsChange(res.stats);
      setItems((prev) => {
        const mapped = prev.map((row) => (row.id === item.id ? res.item : row));
        if (statusFilter !== 'all') {
          return mapped.filter((row) => row.status === statusFilter);
        }
        return mapped;
      });
      if (detailItem?.id === item.id) {
        setDetailItem(res.item);
      }
      onNotice(
        `Đã chuyển trạng thái đóng góp "${item.title}" sang "${FEEDBACK_STATUS_LABELS[nextStatus]}".`,
      );
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Không thể cập nhật trạng thái đóng góp.');
      }
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    onError(null);
    onNotice(null);
    try {
      const res = await api.deleteAdminFeedback(deleteTarget.id);
      setStats(res.stats);
      onStatsChange(res.stats);
      setItems((prev) => prev.filter((row) => row.id !== deleteTarget.id));
      if (detailItem?.id === deleteTarget.id) {
        setDetailItem(null);
      }
      onNotice(`Đã xóa đóng góp "${deleteTarget.title}".`);
      setDeleteTarget(null);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Không thể xóa đóng góp.');
      }
    } finally {
      setDeleting(false);
    }
  }

  const statCards: Array<{
    key: FeedbackStatus | 'all';
    label: string;
    value: number;
    highlight?: boolean;
  }> = [
    { key: 'all', label: 'Tổng đóng góp', value: stats.total },
    { key: 'new', label: 'Mới', value: stats.newCount, highlight: stats.newCount > 0 },
    { key: 'reviewing', label: 'Đang xem xét', value: stats.reviewingCount },
    { key: 'accepted', label: 'Đã tiếp nhận', value: stats.acceptedCount },
    { key: 'resolved', label: 'Đã xử lý', value: stats.resolvedCount },
    { key: 'rejected', label: 'Không phù hợp', value: stats.rejectedCount },
  ];

  return (
    <div className="mt-5 space-y-5">
      {/* KPI summary cards (click to filter) */}
      <section className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {statCards.map((card) => {
          const active = statusFilter === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setStatusFilter(card.key)}
              className={`rounded-xl border p-3.5 text-left transition ${
                active
                  ? 'border-accent bg-blue-50/80 ring-1 ring-accent'
                  : card.highlight
                    ? 'border-blue-300 bg-blue-50/50 hover:bg-blue-50'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-medium text-slate-600">{card.label}</p>
                {card.highlight && (
                  <span
                    className="h-2 w-2 rounded-full bg-accent"
                    aria-label="Có đóng góp mới"
                  />
                )}
              </div>
              <p
                className={`mt-1 text-2xl font-bold ${
                  card.highlight ? 'text-accent' : 'text-slate-900'
                }`}
              >
                {card.value}
              </p>
            </button>
          );
        })}
      </section>

      {/* Filter & search bar */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên người gửi hoặc tiêu đề..."
              className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm"
            />
          </div>

          <select
            aria-label="Lọc theo môn học"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as FeedbackSubject | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="all">Tất cả môn học</option>
            {FEEDBACK_SUBJECTS.map((subj) => (
              <option key={subj} value={subj}>
                {FEEDBACK_SUBJECT_LABELS[subj]}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo loại đóng góp"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as FeedbackCategory | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="all">Tất cả loại đóng góp</option>
            {FEEDBACK_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {FEEDBACK_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo trạng thái xử lý"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as FeedbackStatus | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="all">Tất cả trạng thái</option>
            {FEEDBACK_STATUSES.map((st) => (
              <option key={st} value={st}>
                {FEEDBACK_STATUS_LABELS[st]}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Đang hiển thị <strong>{items.length}</strong> đóng góp
          </span>
          <span>
            Tài liệu Google Drive mở trực tiếp ngoài trình duyệt; không tự tải về máy chủ hay tự
            thêm vào ngân hàng câu hỏi.
          </span>
        </div>
      </section>

      {/* Feedback list */}
      <section className="space-y-3">
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Đang tải danh sách đóng góp...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            <MessageSquareText className="mx-auto mb-2 h-6 w-6 text-slate-400" />
            <p className="font-medium text-slate-800">Chưa có đóng góp nào khớp bộ lọc hiện tại.</p>
            <p className="mt-1 text-xs text-slate-500">
              Khi học sinh gửi ý kiến hoặc tài liệu từ mục Đóng góp ý kiến, danh sách sẽ hiển thị tại
              đây.
            </p>
          </div>
        ) : (
          items.map((item) => {
            const isNew = item.status === 'new';
            const safeDriveUrl = getSafeDriveUrl(item.driveUrl);
            return (
              <article
                key={item.id}
                className={`rounded-xl border p-4 transition sm:p-5 ${
                  isNew
                    ? 'border-blue-300 border-l-4 border-l-accent bg-blue-50/35'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 ${statusBadgeClass(item.status)}`}
                      >
                        {isNew && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                        {FEEDBACK_STATUS_LABELS[item.status]}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                        {FEEDBACK_CATEGORY_LABELS[item.category]}
                      </span>
                      <span className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-accent">
                        {FEEDBACK_SUBJECT_LABELS[item.subject]}
                      </span>
                      {safeDriveUrl && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                          <Link2 className="h-3 w-3" />
                          Có link Drive
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>

                    <p className="line-clamp-2 whitespace-pre-line text-sm text-slate-600">
                      {item.content}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5" />
                        <strong className="text-slate-800">{item.senderName}</strong>
                        <span className="font-mono text-[11px] text-slate-400">
                          ({item.playerId.slice(0, 8).toUpperCase()})
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDateTime(item.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <select
                      aria-label={`Đổi trạng thái cho ${item.title}`}
                      value={item.status}
                      disabled={updatingId === item.id}
                      onChange={(e) =>
                        void handleStatusChange(item, e.target.value as FeedbackStatus)
                      }
                      className="min-h-9 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 disabled:opacity-60"
                    >
                      {FEEDBACK_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {FEEDBACK_STATUS_LABELS[st]}
                        </option>
                      ))}
                    </select>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setDetailItem(item)}
                        className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Chi tiết
                      </button>

                      {safeDriveUrl && (
                        <a
                          href={safeDriveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Mở Drive
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>

      {/* Detail Modal */}
      {detailItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailItem(null);
          }}
        >
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-xl border border-slate-200 bg-white">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 ${statusBadgeClass(detailItem.status)}`}
                  >
                    {FEEDBACK_STATUS_LABELS[detailItem.status]}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                    {FEEDBACK_CATEGORY_LABELS[detailItem.category]}
                  </span>
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-accent">
                    {FEEDBACK_SUBJECT_LABELS[detailItem.subject]}
                  </span>
                </div>
                <h2
                  id="feedback-detail-title"
                  className="mt-2 text-base font-bold text-slate-900 sm:text-lg"
                >
                  {detailItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                aria-label="Đóng"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm">
              <dl className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">Người gửi</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {detailItem.senderName}{' '}
                    <span className="font-mono font-normal text-slate-500">
                      (ID: {detailItem.playerId.slice(0, 8).toUpperCase()})
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Thời gian gửi</dt>
                  <dd className="mt-0.5 font-medium text-slate-800">
                    {formatDateTime(detailItem.createdAt)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Cập nhật trạng thái gần nhất</dt>
                  <dd className="mt-0.5 text-slate-700">{formatDateTime(detailItem.updatedAt)}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Mã đóng góp</dt>
                  <dd className="mt-0.5 font-mono text-slate-700">
                    {detailItem.id.slice(0, 12).toUpperCase()}
                  </dd>
                </div>
              </dl>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Nội dung chi tiết
                </h3>
                <div className="mt-1.5 whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-white p-4 leading-relaxed text-slate-800">
                  {detailItem.content}
                </div>
              </div>

              {(() => {
                const safeUrl = getSafeDriveUrl(detailItem.driveUrl);
                if (!safeUrl) return null;
                return (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                        <Link2 className="h-4 w-4" />
                        Tài liệu Google Drive đính kèm
                      </span>
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Mở tài liệu trên Google Drive
                      </a>
                    </div>
                    <p className="mt-2 break-all font-mono text-xs text-emerald-900">{safeUrl}</p>
                    <p className="mt-1.5 text-[11px] text-emerald-800">
                      Kiểm tra nội dung tài liệu trực tiếp trên Google Drive trước khi nhập hoặc cập
                      nhật thủ công vào ngân hàng câu hỏi / tổng hợp kiến thức.
                    </p>
                  </div>
                );
              })()}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="detail-feedback-status"
                  className="text-xs font-semibold text-slate-700"
                >
                  Trạng thái:
                </label>
                <select
                  id="detail-feedback-status"
                  value={detailItem.status}
                  disabled={updatingId === detailItem.id}
                  onChange={(e) =>
                    void handleStatusChange(detailItem, e.target.value as FeedbackStatus)
                  }
                  className="min-h-9 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                >
                  {FEEDBACK_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {FEEDBACK_STATUS_LABELS[st]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(detailItem)}
                  className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa đóng góp
                </button>
                <button
                  type="button"
                  onClick={() => setDetailItem(null)}
                  className="min-h-9 rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-feedback-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleting) setDeleteTarget(null);
          }}
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6">
            <h2 id="delete-feedback-title" className="text-lg font-bold text-slate-900">
              Xác nhận xóa đóng góp
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Bạn có chắc chắn muốn xóa đóng góp{' '}
              <strong className="text-slate-900">“{deleteTarget.title}”</strong> của{' '}
              <strong className="text-slate-900">{deleteTarget.senderName}</strong>?
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              Thao tác này không thể hoàn tác nhưng không ảnh hưởng dữ liệu người chơi, bảng xếp
              hạng hay ngân hàng câu hỏi.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => void handleConfirmDelete()}
                className="min-h-10 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? 'Đang xóa...' : 'Xác nhận xóa'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
