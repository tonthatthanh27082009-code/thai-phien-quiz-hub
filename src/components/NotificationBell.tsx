import { Bell, CheckCheck, Clock, Pin, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  NOTIFICATION_PRIORITY_LABELS,
  NOTIFICATION_TARGET_LABELS,
  type NotificationPriority,
  type StudentNotificationItem,
} from '@shared/types';
import { api, ApiError } from '../lib/api';
import { formatDateTime } from '../lib/format';
import { NotificationContentRenderer } from './NotificationContentRenderer';

interface NotificationBellProps {
  playerId: string;
}

const POLL_INTERVAL_MS = 45_000;
const VISIBILITY_MIN_GAP_MS = 15_000;

function priorityBadgeClass(priority: NotificationPriority): string {
  switch (priority) {
    case 'urgent':
      return 'border-red-300 bg-red-50 text-red-800 font-bold';
    case 'important':
      return 'border-amber-300 bg-amber-50 text-amber-900 font-semibold';
    default:
      return 'border-slate-200 bg-slate-100 text-slate-600 font-medium';
  }
}

export function NotificationBell({ playerId }: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [items, setItems] = useState<StudentNotificationItem[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [markingAll, setMarkingAll] = useState(false);
  const [selected, setSelected] = useState<StudentNotificationItem | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastPollAtRef = useRef<number>(0);

  const fetchUnreadCount = useCallback(async () => {
    try {
      lastPollAtRef.current = Date.now();
      const res = await api.getUnreadNotificationCount();
      setUnreadCount(res.unreadCount);
    } catch {
      // Silently ignore transient polling errors
    }
  }, []);

  const fetchNotifications = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      lastPollAtRef.current = Date.now();
      const res = await api.getStudentNotifications(50);
      setItems(res.items);
      setUnreadCount(res.unreadCount);
    } catch (err) {
      setListError(
        err instanceof ApiError ? err.message : 'Không thể tải danh sách thông báo. Vui lòng thử lại.',
      );
    } finally {
      setLoadingList(false);
    }
  }, []);

  // Initial fetch + visibility-aware polling every 45 seconds
  useEffect(() => {
    setOpen(false);
    setSelected(null);
    setItems([]);
    void fetchUnreadCount();

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void fetchUnreadCount();
      }
    }, POLL_INTERVAL_MS);

    function handleVisibilityChange() {
      if (
        document.visibilityState === 'visible' &&
        Date.now() - lastPollAtRef.current >= VISIBILITY_MIN_GAP_MS
      ) {
        void fetchUnreadCount();
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [fetchUnreadCount, playerId]);

  // Close popover on outside click (when detail modal is not active)
  useEffect(() => {
    if (!open) return;
    function handleOutsideClick(e: MouseEvent) {
      if (selected) return;
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open, selected]);

  // Close modal first, then popover on Escape
  useEffect(() => {
    if (!open && !selected) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (selected) {
        setSelected(null);
      } else if (open) {
        setOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, selected]);

  function handleTogglePopover() {
    const next = !open;
    setOpen(next);
    if (next) {
      void fetchNotifications();
    }
  }

  async function handleOpenNotification(item: StudentNotificationItem) {
    setSelected(item);
    setOpen(false);

    if (!item.isRead) {
      try {
        const res = await api.markNotificationRead(item.id);
        setUnreadCount(res.unreadCount);
        setItems((prev) =>
          prev.map((row) =>
            row.id === item.id ? { ...row, isRead: true, readAt: res.readAt } : row,
          ),
        );
        setSelected((cur) =>
          cur && cur.id === item.id ? { ...cur, isRead: true, readAt: res.readAt } : cur,
        );
      } catch {
        // Keep modal open even if background read sync failed
      }
    }
  }

  async function handleMarkAllRead() {
    if (markingAll || unreadCount === 0) return;
    setMarkingAll(true);
    setListError(null);
    try {
      const res = await api.markAllNotificationsRead();
      const nowIso = new Date().toISOString();
      setUnreadCount(res.unreadCount);
      setItems((prev) =>
        prev.map((row) => (row.isRead ? row : { ...row, isRead: true, readAt: nowIso })),
      );
    } catch (err) {
      setListError(
        err instanceof ApiError ? err.message : 'Không thể đánh dấu tất cả thông báo đã đọc.',
      );
    } finally {
      setMarkingAll(false);
    }
  }

  const badgeText = unreadCount > 99 ? '99+' : String(unreadCount);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={handleTogglePopover}
        aria-label={
          unreadCount > 0 ? `Thông báo (${unreadCount} chưa đọc)` : 'Thông báo'
        }
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg border transition ${
          open
            ? 'border-accent bg-blue-50 text-accent'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }`}
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 inline-flex min-w-[18px] items-center justify-center rounded-full bg-red-600 px-1 py-0.5 text-[10px] leading-none font-bold text-white ring-2 ring-white"
          >
            {badgeText}
          </span>
        )}
      </button>

      {/* Notification Popover / Dropdown */}
      {open && (
        <div
          role="dialog"
          aria-label="Bảng thông báo"
          className="fixed inset-x-3 top-16 z-40 flex max-h-[min(78vh,540px)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg sm:absolute sm:inset-x-auto sm:top-full sm:right-0 sm:mt-2 sm:w-96"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900">Thông báo</h2>
              {unreadCount > 0 && (
                <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700">
                  {unreadCount} mới
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={markingAll || unreadCount === 0}
                onClick={() => void handleMarkAllRead()}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-accent hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                <span>Đánh dấu tất cả đã đọc</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Đóng bảng thông báo"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loadingList ? (
              <div className="p-8 text-center text-xs text-slate-500">Đang tải thông báo...</div>
            ) : listError ? (
              <div className="space-y-3 p-6 text-center">
                <p className="text-xs font-medium text-red-700">{listError}</p>
                <button
                  type="button"
                  onClick={() => void fetchNotifications()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Thử lại
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="p-8 text-center">
                <Bell className="mx-auto mb-2 h-6 w-6 text-slate-300" />
                <p className="text-sm font-medium text-slate-700">Bạn chưa có thông báo nào</p>
                <p className="mt-1 text-xs text-slate-500">
                  Thông báo mới từ quản trị viên sẽ hiển thị tại đây.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {items.map((item) => {
                  const isUnread = !item.isRead;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => void handleOpenNotification(item)}
                        className={`block w-full px-4 py-3 text-left transition hover:bg-slate-50 ${
                          isUnread ? 'bg-blue-50/45' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            {isUnread && (
                              <span
                                className="h-2 w-2 shrink-0 rounded-full bg-accent"
                                aria-label="Chưa đọc"
                              />
                            )}
                            {item.isPinned && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-blue-100 px-1.5 py-0.5 font-semibold text-blue-900">
                                <Pin className="h-2.5 w-2.5" />
                                Ghim
                              </span>
                            )}
                            <span
                              className={`rounded border px-1.5 py-0.5 ${priorityBadgeClass(item.priority)}`}
                            >
                              {NOTIFICATION_PRIORITY_LABELS[item.priority]}
                            </span>
                            <span
                              className={`text-[11px] font-medium ${
                                isUnread ? 'text-accent' : 'text-slate-400'
                              }`}
                            >
                              {isUnread ? 'Chưa đọc' : 'Đã đọc'}
                            </span>
                          </div>
                        </div>

                        <p
                          className={`mt-1.5 line-clamp-2 text-sm ${
                            isUnread ? 'font-bold text-slate-900' : 'font-medium text-slate-700'
                          }`}
                        >
                          {item.title}
                        </p>

                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                          {item.preview}
                        </p>

                        <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-slate-400">
                          <Clock className="h-3 w-3" />
                          {formatDateTime(item.publishedAt)}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Notification Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-notif-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="flex max-h-[88vh] w-full max-w-lg flex-col rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {selected.isPinned && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-blue-100 px-2 py-0.5 font-semibold text-blue-900">
                      <Pin className="h-3 w-3" />
                      Ghim
                    </span>
                  )}
                  <span
                    className={`rounded-md border px-2 py-0.5 ${priorityBadgeClass(selected.priority)}`}
                  >
                    {NOTIFICATION_PRIORITY_LABELS[selected.priority]}
                  </span>
                  {selected.target !== 'all' && (
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 font-medium text-accent">
                      {NOTIFICATION_TARGET_LABELS[selected.target]}
                    </span>
                  )}
                </div>
                <h2
                  id="student-notif-detail-title"
                  className="mt-2 break-words text-base font-bold text-slate-900 sm:text-lg"
                >
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Đóng chi tiết thông báo"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                  Người đăng: <strong className="text-slate-900">{selected.authorName}</strong>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {formatDateTime(selected.publishedAt)}
                </span>
              </div>

              <div className="rounded-lg border border-slate-100 bg-white p-1">
                <NotificationContentRenderer content={selected.content} />
              </div>
            </div>

            <div className="flex items-center justify-end border-t border-slate-200 px-5 py-3.5">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-10 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
