import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Info,
  Link2,
  MessageSquarePlus,
  Send,
  User,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FEEDBACK_CATEGORIES,
  FEEDBACK_CATEGORY_LABELS,
  FEEDBACK_LIMITS,
  FEEDBACK_STATUS_LABELS,
  FEEDBACK_SUBJECT_LABELS,
  FEEDBACK_SUBJECTS,
  validateGoogleDriveUrl,
  type FeedbackCategory,
  type FeedbackSubject,
  type FeedbackSubmitResponse,
} from '@shared/types';
import { Header } from '../components/Header';
import { useSession } from '../context/SessionContext';
import { api, ApiError } from '../lib/api';
import { formatDateTime } from '../lib/format';

export function FeedbackPage() {
  const { player, refreshSession } = useSession();
  const navigate = useNavigate();

  const [category, setCategory] = useState<FeedbackCategory>('add_question');
  const [subject, setSubject] = useState<FeedbackSubject>('lich-su-12');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [driveUrl, setDriveUrl] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<FeedbackSubmitResponse | null>(null);

  const trimmedDrive = driveUrl.trim();
  const driveCheck = trimmedDrive ? validateGoogleDriveUrl(trimmedDrive) : null;

  function handleResetForm() {
    setReceipt(null);
    setError(null);
    setTitle('');
    setContent('');
    setDriveUrl('');
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (trimmedTitle.length < FEEDBACK_LIMITS.titleMin) {
      setError(`Tiêu đề đóng góp cần ít nhất ${FEEDBACK_LIMITS.titleMin} kí tự.`);
      return;
    }
    if (trimmedTitle.length > FEEDBACK_LIMITS.titleMax) {
      setError(`Tiêu đề đóng góp tối đa ${FEEDBACK_LIMITS.titleMax} kí tự.`);
      return;
    }
    if (trimmedContent.length < FEEDBACK_LIMITS.contentMin) {
      setError(`Nội dung chi tiết cần ít nhất ${FEEDBACK_LIMITS.contentMin} kí tự.`);
      return;
    }
    if (trimmedContent.length > FEEDBACK_LIMITS.contentMax) {
      setError(`Nội dung chi tiết tối đa ${FEEDBACK_LIMITS.contentMax} kí tự.`);
      return;
    }
    if (trimmedDrive) {
      const check = validateGoogleDriveUrl(trimmedDrive);
      if (!check.valid) {
        setError(check.error);
        return;
      }
    }

    setSubmitting(true);
    try {
      const submitted = await api.submitFeedback({
        category,
        subject,
        title: trimmedTitle,
        content: trimmedContent,
        driveUrl: trimmedDrive || null,
      });
      setReceipt(submitted);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        await refreshSession();
        navigate('/access', { replace: true });
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : 'Không thể gửi đóng góp lúc này. Vui lòng thử lại sau.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:py-8">
        <div className="mb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-accent sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại trang chủ
          </Link>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-accent">
              <MessageSquarePlus className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Đóng góp ý kiến
              </h1>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Gửi đề xuất bổ sung câu hỏi, lý thuyết, báo lỗi đáp án, chia sẻ đề cương ôn tập hoặc
                góp ý cải thiện THÁI PHIÊN QUIZ HUB trực tiếp đến quản trị viên.
              </p>
            </div>
          </div>

          {receipt ? (
            <div className="mt-6 rounded-xl border border-green-200 bg-green-50/70 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-700" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-bold text-green-900">
                    Cảm ơn bạn đã gửi đóng góp!
                  </h2>
                  <p className="mt-1 text-sm text-green-800">
                    Ý kiến của bạn đã được ghi nhận và chuyển tới quản trị viên để xem xét.
                  </p>

                  <dl className="mt-4 space-y-2 rounded-lg border border-green-200 bg-white p-4 text-xs sm:text-sm">
                    <div className="flex flex-wrap justify-between gap-1">
                      <dt className="text-slate-500">Người gửi:</dt>
                      <dd className="font-semibold text-slate-900">{receipt.senderName}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-1">
                      <dt className="text-slate-500">Loại đóng góp:</dt>
                      <dd className="font-medium text-slate-800">
                        {FEEDBACK_CATEGORY_LABELS[receipt.category]}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-1">
                      <dt className="text-slate-500">Môn học:</dt>
                      <dd className="font-medium text-slate-800">
                        {FEEDBACK_SUBJECT_LABELS[receipt.subject]}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-1">
                      <dt className="text-slate-500">Tiêu đề:</dt>
                      <dd className="font-semibold text-slate-900">{receipt.title}</dd>
                    </div>
                    {receipt.driveUrl && (
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <dt className="text-slate-500">Tài liệu Google Drive:</dt>
                        <dd>
                          <a
                            href={receipt.driveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                          >
                            Đã đính kèm link
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </dd>
                      </div>
                    )}
                    <div className="flex flex-wrap justify-between gap-1">
                      <dt className="text-slate-500">Trạng thái:</dt>
                      <dd className="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-accent">
                        {FEEDBACK_STATUS_LABELS[receipt.status]}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-1">
                      <dt className="text-slate-500">Thời gian gửi:</dt>
                      <dd className="text-slate-700">{formatDateTime(receipt.createdAt)}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
                    >
                      <MessageSquarePlus className="h-4 w-4" />
                      Gửi đóng góp khác
                    </button>
                    <Link
                      to="/"
                      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Quay lại trang chủ
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Auto-filled sender info (read-only from logged-in session) */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <User className="h-4 w-4 shrink-0 text-slate-500" />
                  <span className="text-xs font-medium text-slate-500 sm:text-sm">Người gửi:</span>
                  <strong className="text-slate-900">{player?.displayName ?? 'Học sinh'}</strong>
                </div>
                <span className="text-xs text-slate-500">
                  Tự động lấy từ tài khoản đang đăng nhập
                </span>
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="feedback-category"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Loại đóng góp <span className="text-red-600">*</span>
                </label>
                <select
                  id="feedback-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-accent"
                >
                  {FEEDBACK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {FEEDBACK_CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject */}
              <fieldset>
                <legend className="block text-sm font-semibold text-slate-800">
                  Môn học liên quan <span className="text-red-600">*</span>
                </legend>
                <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  {FEEDBACK_SUBJECTS.map((subj) => {
                    const active = subject === subj;
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => setSubject(subj)}
                        aria-pressed={active}
                        className={`min-h-11 rounded-lg border px-3 py-2 text-center text-xs font-semibold transition sm:text-sm ${
                          active
                            ? 'border-accent bg-blue-50 text-accent'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {FEEDBACK_SUBJECT_LABELS[subj]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Title */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="feedback-title"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Tiêu đề đóng góp <span className="text-red-600">*</span>
                  </label>
                  <span className="text-xs text-slate-500">
                    {title.trim().length}/{FEEDBACK_LIMITS.titleMax}
                  </span>
                </div>
                <input
                  id="feedback-title"
                  type="text"
                  required
                  maxLength={FEEDBACK_LIMITS.titleMax}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Đề xuất thêm câu hỏi Đúng/Sai Bài 8 Lịch sử 12"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent"
                />
              </div>

              {/* Detail content */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="feedback-content"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Nội dung chi tiết <span className="text-red-600">*</span>
                  </label>
                  <span className="text-xs text-slate-500">
                    {content.trim().length}/{FEEDBACK_LIMITS.contentMax}
                  </span>
                </div>
                <textarea
                  id="feedback-content"
                  required
                  rows={5}
                  maxLength={FEEDBACK_LIMITS.contentMax}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Mô tả rõ đề xuất, nội dung câu hỏi/lý thuyết muốn bổ sung, mã câu bị lỗi (nếu có) hoặc mô tả tài liệu bạn gửi kèm..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-accent"
                />
              </div>

              {/* Optional Google Drive URL */}
              <div>
                <label
                  htmlFor="feedback-drive-url"
                  className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm font-semibold text-slate-800"
                >
                  <Link2 className="h-4 w-4 shrink-0 text-accent" />
                  <span>Link Google Drive tài liệu</span>
                  <span className="font-normal text-slate-500">(không bắt buộc)</span>
                </label>
                <input
                  id="feedback-drive-url"
                  type="url"
                  maxLength={FEEDBACK_LIMITS.driveUrlMax}
                  value={driveUrl}
                  onChange={(e) => setDriveUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/... hoặc https://drive.google.com/drive/folders/..."
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent ${
                    driveCheck && !driveCheck.valid ? 'border-red-300' : 'border-slate-300'
                  }`}
                />

                {driveCheck && !driveCheck.valid && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">{driveCheck.error}</p>
                )}
                {driveCheck && driveCheck.valid && (
                  <p className="mt-1.5 text-xs font-medium text-green-700">
                    Đường dẫn Google Drive hợp lệ.
                  </p>
                )}

                <div className="mt-2.5 rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
                  <div className="flex items-start gap-2">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-900">
                        Hướng dẫn chia sẻ tài liệu Google Drive để quản trị viên xem được:
                      </p>
                      <ol className="list-decimal space-y-0.5 pl-4 text-slate-700">
                        <li>
                          Mở tệp (file câu hỏi, đề cương, lý thuyết, đề tham khảo) hoặc thư mục trên{' '}
                          <strong>Google Drive</strong>.
                        </li>
                        <li>
                          Nhấn <strong>Chia sẻ (Share)</strong> → ở mục{' '}
                          <em>Quyền truy cập chung</em> chọn{' '}
                          <strong>Bất kỳ ai có đường liên kết</strong> với vai trò{' '}
                          <strong>Người xem (Viewer)</strong>.
                        </li>
                        <li>
                          Nhấn <strong>Sao chép đường liên kết</strong> và dán vào ô phía trên.
                        </li>
                      </ol>
                      <p className="pt-1 text-[11px] text-slate-600">
                        Lưu ý: Website chỉ nhận đường dẫn Google Drive hợp lệ, không tự tải tệp về
                        máy chủ và không tự đưa câu hỏi vào ngân hàng. Quản trị viên sẽ kiểm tra và
                        duyệt nội dung trước khi cập nhật.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                <Link
                  to="/"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Hủy
                </Link>
                <button
                  type="submit"
                  disabled={submitting || Boolean(driveCheck && !driveCheck.valid)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Đang gửi...' : 'Gửi đóng góp'}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
