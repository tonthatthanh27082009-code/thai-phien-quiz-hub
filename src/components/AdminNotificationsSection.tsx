import {
  AlertCircle,
  Bell,
  Clock,
  Eye,
  Info,
  Pencil,
  Pin,
  PinOff,
  Plus,
  Search,
  Send,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  NOTIFICATION_LIMITS,
  NOTIFICATION_PRIORITIES,
  NOTIFICATION_PRIORITY_LABELS,
  NOTIFICATION_STATUS_LABELS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TARGET_LABELS,
  NOTIFICATION_TARGETS,
  type AdminNotificationItem,
  type AdminNotificationStats,
  type NotificationPriority,
  type NotificationStatus,
  type NotificationTarget,
} from '@shared/types';
import { api, ApiError } from '../lib/api';
import { formatDateTime } from '../lib/format';
import { NotificationContentRenderer } from './NotificationContentRenderer';

interface AdminNotificationsSectionProps {
  onNotice: (msg: string | null) => void;
  onError: (msg: string | null) => void;
  onUnauthorized: () => void;
}

function priorityBadgeClass(priority: NotificationPriority): string {
  switch (priority) {
    case 'urgent':
      return 'border-red-300 bg-red-50 text-red-800 font-bold';
    case 'important':
      return 'border-amber-300 bg-amber-50 text-amber-900 font-semibold';
    default:
      return 'border-slate-200 bg-slate-100 text-slate-700 font-medium';
  }
}

function cardAccentClass(priority: NotificationPriority, isPinned: boolean): string {
  if (priority === 'urgent') return 'border-red-200 border-l-4 border-l-red-600 bg-red-50/25';
  if (priority === 'important')
    return 'border-amber-200 border-l-4 border-l-amber-500 bg-amber-50/20';
  if (isPinned) return 'border-blue-200 border-l-4 border-l-accent bg-blue-50/20';
  return 'border-slate-200 bg-white';
}

export function AdminNotificationsSection({
  onNotice,
  onError,
  onUnauthorized,
}: AdminNotificationsSectionProps) {
  const [items, setItems] = useState<AdminNotificationItem[]>([]);
  const [stats, setStats] = useState<AdminNotificationStats>({
    total: 0,
    publishedCount: 0,
    draftCount: 0,
    pinnedCount: 0,
    totalReads: 0,
  });
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<NotificationPriority | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<NotificationStatus | 'all'>('all');
  const [targetFilter, setTargetFilter] = useState<NotificationTarget | 'all'>('all');

  // Create / Edit modal state
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminNotificationItem | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<NotificationPriority>('normal');
  const [target, setTarget] = useState<NotificationTarget>('all');
  const [status, setStatus] = useState<NotificationStatus>('published');
  const [isPinned, setIsPinned] = useState(false);
  const [editorTab, setEditorTab] = useState<'write' | 'preview'>('write');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Pin & Delete modal state
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminNotificationItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    onError(null);
    try {
      const res = await api.getAdminNotifications({
        search: searchQuery,
        priority: priorityFilter,
        status: statusFilter,
        target: targetFilter,
      });
      setItems(res.items);
      setStats(res.stats);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Không thể tải danh sách thông báo.');
      }
    } finally {
      setLoading(false);
    }
  }, [onError, onUnauthorized, priorityFilter, searchQuery, statusFilter, targetFilter]);

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications]);

  useEffect(() => {
    if (!formOpen && !deleteTarget) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (deleteTarget && !deleting) {
        setDeleteTarget(null);
      } else if (formOpen && !saving) {
        setFormOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [deleteTarget, deleting, formOpen, saving]);

  function openCreateModal() {
    setEditingItem(null);
    setTitle('');
    setContent('');
    setPriority('normal');
    setTarget('all');
    setStatus('published');
    setIsPinned(false);
    setEditorTab('write');
    setFormError(null);
    setFormOpen(true);
  }

  function openEditModal(item: AdminNotificationItem) {
    setEditingItem(item);
    setTitle(item.title);
    setContent(item.content);
    setPriority(item.priority);
    setTarget(item.target);
    setStatus(item.status);
    setIsPinned(item.isPinned);
    setEditorTab('write');
    setFormError(null);
    setFormOpen(true);
  }

  async function handleSubmitForm(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (trimmedTitle.length < NOTIFICATION_LIMITS.titleMin) {
      setFormError(`Tiêu đề thông báo cần ít nhất ${NOTIFICATION_LIMITS.titleMin} kí tự.`);
      return;
    }
    if (trimmedContent.length < NOTIFICATION_LIMITS.contentMin) {
      setFormError(`Nội dung thông báo cần ít nhất ${NOTIFICATION_LIMITS.contentMin} kí tự.`);
      return;
    }

    setSaving(true);
    onError(null);
    onNotice(null);
    try {
      const payload = {
        title: trimmedTitle,
        content: trimmedContent,
        priority,
        target,
        status,
        isPinned,
      };
      if (editingItem) {
        await api.updateAdminNotification(editingItem.id, payload);
        onNotice(
          `Đã cập nhật thông báo “${trimmedTitle}” (${status === 'published' ? 'Đã đăng' : 'Bản nháp'}).`,
        );
      } else {
        await api.createAdminNotification(payload);
        onNotice(
          status === 'published'
            ? `Đã đăng thông báo mới “${trimmedTitle}”.`
            : `Đã lưu bản nháp thông báo “${trimmedTitle}”.`,
        );
      }
      setFormOpen(false);
      await loadNotifications();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setFormOpen(false);
        onUnauthorized();
      } else {
        setFormError(err instanceof ApiError ? err.message : 'Không thể lưu thông báo.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePin(item: AdminNotificationItem) {
    setBusyId(item.id);
    onError(null);
    onNotice(null);
    try {
      const nextPinned = !item.isPinned;
      await api.pinAdminNotification(item.id, nextPinned);
      onNotice(
        nextPinned
          ? `Đã ghim thông báo “${item.title}” lên đầu danh sách.`
          : `Đã bỏ ghim thông báo “${item.title}”.`,
      );
      await loadNotifications();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Không thể thay đổi trạng thái ghim.');
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    onError(null);
    onNotice(null);
    try {
      await api.deleteAdminNotification(deleteTarget.id);
      onNotice(`Đã xóa thông báo “${deleteTarget.title}”.`);
      setDeleteTarget(null);
      await loadNotifications();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setDeleteTarget(null);
        onUnauthorized();
      } else {
        onError(err instanceof ApiError ? err.message : 'Không thể xóa thông báo.');
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="mt-5 space-y-5">
      {/* KPI Statistics */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <button
          type="button"
          onClick={() => setStatusFilter('all')}
          className={`rounded-xl border p-4 text-left transition ${
            statusFilter === 'all'
              ? 'border-accent bg-blue-50/70 ring-1 ring-accent'
              : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <p className="text-xs font-medium text-slate-500">Tổng số thông báo</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{stats.total}</p>
          <p className="text-[11px] text-slate-500">Đang ghim: {stats.pinnedCount}</p>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('published')}
          className={`rounded-xl border p-4 text-left transition ${
            statusFilter === 'published'
              ? 'border-accent bg-blue-50/70 ring-1 ring-accent'
              : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <p className="text-xs font-medium text-slate-500">Đã đăng</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">{stats.publishedCount}</p>
          <p className="text-[11px] text-slate-500">Hiển thị tới học sinh</p>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('draft')}
          className={`rounded-xl border p-4 text-left transition ${
            statusFilter === 'draft'
              ? 'border-accent bg-blue-50/70 ring-1 ring-accent'
              : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <p className="text-xs font-medium text-slate-500">Bản nháp</p>
          <p className="mt-1 text-2xl font-bold text-amber-700">{stats.draftCount}</p>
          <p className="text-[11px] text-slate-500">Ẩn khỏi học sinh</p>
        </button>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Tổng lượt đã đọc</p>
          <p className="mt-1 text-2xl font-bold text-accent">{stats.totalReads}</p>
          <p className="text-[11px] text-slate-500">Tính theo từng học sinh</p>
        </div>
      </section>

      {/* Toolbar & Filters */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            Tạo thông báo mới
          </button>
          <span className="text-xs text-slate-500">
            Đang hiển thị <strong>{items.length}</strong> thông báo
          </span>
        </div>

        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm theo tiêu đề thông báo..."
              className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm"
            />
          </div>

          <select
            aria-label="Lọc theo mức độ ưu tiên"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as NotificationPriority | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="all">Tất cả mức độ ưu tiên</option>
            {NOTIFICATION_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {NOTIFICATION_PRIORITY_LABELS[p]}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo trạng thái"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as NotificationStatus | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="all">Tất cả trạng thái</option>
            {NOTIFICATION_STATUSES.map((st) => (
              <option key={st} value={st}>
                {NOTIFICATION_STATUS_LABELS[st]}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo đối tượng nhận"
            value={targetFilter}
            onChange={(e) => setTargetFilter(e.target.value as NotificationTarget | 'all')}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
          >
            <option value="all">Tất cả đối tượng</option>
            {NOTIFICATION_TARGETS.map((t) => (
              <option key={t} value={t}>
                {NOTIFICATION_TARGET_LABELS[t]}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Notification List */}
      <section className="space-y-3">
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Đang tải danh sách thông báo...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            <Bell className="mx-auto mb-2 h-6 w-6 text-slate-400" />
            <p className="font-medium text-slate-800">Chưa có thông báo nào khớp bộ lọc hiện tại.</p>
            <p className="mt-1 text-xs text-slate-500">
              Nhấn <strong>Tạo thông báo mới</strong> để gửi thông báo đến học sinh THPT Thái Phiên.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <article
              key={item.id}
              className={`rounded-xl border p-4 sm:p-5 ${cardAccentClass(item.priority, item.isPinned)}`}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {item.isPinned && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-blue-100 px-2 py-0.5 font-semibold text-blue-900">
                        <Pin className="h-3 w-3" />
                        Đã ghim
                      </span>
                    )}
                    <span
                      className={`rounded-md border px-2 py-0.5 ${priorityBadgeClass(item.priority)}`}
                    >
                      {NOTIFICATION_PRIORITY_LABELS[item.priority]}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-semibold ${
                        item.status === 'published'
                          ? 'bg-emerald-50 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {NOTIFICATION_STATUS_LABELS[item.status]}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 font-medium text-accent">
                      <Users className="h-3 w-3" />
                      {NOTIFICATION_TARGET_LABELS[item.target]}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                      <Eye className="h-3 w-3" />
                      {item.readCount} lượt đọc
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>

                  <div className="rounded-lg border border-slate-200/80 bg-white/90 p-3">
                    <NotificationContentRenderer content={item.content} />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Tạo: {formatDateTime(item.createdAt)}
                    </span>
                    <span>Cập nhật: {formatDateTime(item.updatedAt)}</span>
                    {item.publishedAt && <span>Đăng lúc: {formatDateTime(item.publishedAt)}</span>}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:flex-col sm:items-stretch">
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => void handleTogglePin(item)}
                    className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold disabled:opacity-60 ${
                      item.isPinned
                        ? 'border-blue-300 bg-blue-50 text-blue-900 hover:bg-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.isPinned ? (
                      <>
                        <PinOff className="h-3.5 w-3.5" />
                        Bỏ ghim
                      </>
                    ) : (
                      <>
                        <Pin className="h-3.5 w-3.5" />
                        Ghim
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Sửa
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Xóa
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Create / Edit Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notif-form-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) setFormOpen(false);
          }}
        >
          <div className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 id="notif-form-title" className="text-base font-bold text-slate-900 sm:text-lg">
                {editingItem ? 'Chỉnh sửa thông báo' : 'Tạo thông báo mới'}
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={() => setFormOpen(false)}
                aria-label="Đóng"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="admin-notif-title"
                      className="text-xs font-semibold text-slate-800 sm:text-sm"
                    >
                      Tiêu đề thông báo <span className="text-red-600">*</span>
                    </label>
                    <span className="text-xs text-slate-500">
                      {title.trim().length}/{NOTIFICATION_LIMITS.titleMax}
                    </span>
                  </div>
                  <input
                    id="admin-notif-title"
                    type="text"
                    required
                    maxLength={NOTIFICATION_LIMITS.titleMax}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ví dụ: Cập nhật bộ câu hỏi ôn tập cuối kỳ I Lịch sử & Địa lý 12"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="admin-notif-content"
                      className="text-xs font-semibold text-slate-800 sm:text-sm"
                    >
                      Nội dung <span className="text-red-600">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">
                        {content.trim().length}/{NOTIFICATION_LIMITS.contentMax}
                      </span>
                      <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => setEditorTab('write')}
                          className={`rounded-md px-2.5 py-1 ${
                            editorTab === 'write'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600'
                          }`}
                        >
                          Soạn thảo
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditorTab('preview')}
                          className={`rounded-md px-2.5 py-1 ${
                            editorTab === 'preview'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600'
                          }`}
                        >
                          Xem trước
                        </button>
                      </div>
                    </div>
                  </div>

                  {editorTab === 'write' ? (
                    <>
                      <textarea
                        id="admin-notif-content"
                        required
                        rows={6}
                        maxLength={NOTIFICATION_LIMITS.contentMax}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={
                          'Hỗ trợ định dạng an toàn:\n- Xuống dòng trực tiếp\n- **Chữ in đậm**\n- Danh sách bắt đầu bằng dấu - hoặc *\n- Link https://... sẽ tự động bấm mở được'
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm leading-relaxed"
                      />
                      <p className="mt-1 text-[11px] text-slate-500">
                        Hỗ trợ xuống dòng, <code>**in đậm**</code>, danh sách gạch đầu dòng (
                        <code>- mục</code>) và link <code>https://...</code>. Mã HTML/JavaScript
                        được hiển thị thuần văn bản để chống XSS.
                      </p>
                    </>
                  ) : (
                    <div className="mt-1.5 min-h-[150px] rounded-lg border border-slate-200 bg-slate-50 p-4">
                      {content.trim() ? (
                        <NotificationContentRenderer content={content} />
                      ) : (
                        <p className="text-xs text-slate-400">Chưa có nội dung để xem trước.</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="admin-notif-priority"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Mức độ ưu tiên
                    </label>
                    <select
                      id="admin-notif-priority"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as NotificationPriority)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {NOTIFICATION_PRIORITIES.map((p) => (
                        <option key={p} value={p}>
                          {NOTIFICATION_PRIORITY_LABELS[p]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-notif-target"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Đối tượng nhận
                    </label>
                    <select
                      id="admin-notif-target"
                      value={target}
                      onChange={(e) => setTarget(e.target.value as NotificationTarget)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {NOTIFICATION_TARGETS.map((t) => (
                        <option key={t} value={t}>
                          {NOTIFICATION_TARGET_LABELS[t]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-notif-status"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Trạng thái
                    </label>
                    <select
                      id="admin-notif-status"
                      value={status}
                      onChange={(e) => setStatus(e.target.value as NotificationStatus)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="published">Đăng ngay</option>
                      <option value="draft">Lưu bản nháp</option>
                    </select>
                  </div>
                </div>

                {target !== 'all' && (
                  <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      Chỉ hiển thị cho học sinh đã học lý thuyết hoặc làm bài môn{' '}
                      <strong>{target === 'lich-su-12' ? 'Lịch sử 12' : 'Địa lý 12'}</strong>. Nếu
                      đây là thông báo quan trọng/khẩn cấp cần mọi học sinh (kể cả học sinh mới vào
                      lần đầu) nhìn thấy ngay, hãy chọn <strong>Tất cả học sinh</strong>.
                    </span>
                  </div>
                )}

                <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={isPinned}
                    onChange={(e) => setIsPinned(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-accent"
                  />
                  Ghim thông báo lên đầu danh sách
                </label>

                {editingItem && editingItem.status === 'published' && (
                  <div className="flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2.5 text-xs text-slate-700">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>
                      Chỉnh sửa thông báo đã đăng sẽ giữ nguyên trạng thái đã đọc của các học sinh
                      đã xem trước đó. Nếu muốn gửi lại như thông báo chưa đọc, hãy tạo một thông
                      báo mới.
                    </span>
                  </div>
                )}

                {formError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                  >
                    {formError}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2.5 border-t border-slate-200 px-5 py-3.5">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setFormOpen(false)}
                  className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {saving
                    ? 'Đang lưu...'
                    : editingItem
                      ? 'Lưu thay đổi'
                      : status === 'published'
                        ? 'Đăng thông báo'
                        : 'Lưu bản nháp'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-notif-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleting) setDeleteTarget(null);
          }}
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6">
            <h2 id="delete-notif-title" className="text-lg font-bold text-slate-900">
              Xác nhận xóa thông báo
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Bạn có chắc chắn muốn xóa thông báo{' '}
              <strong className="text-slate-900">“{deleteTarget.title}”</strong>?
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              Lịch sử đã đọc liên quan đến thông báo này cũng sẽ được dọn sạch tự động, không ảnh
              hưởng dữ liệu người chơi, bảng xếp hạng hay ngân hàng câu hỏi.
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
