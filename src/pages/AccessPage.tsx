import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useSession } from '../context/SessionContext';
import { ApiError } from '../lib/api';

export function AccessPage() {
  const { loading, player, login } = useSession();
  const navigate = useNavigate();

  const [accessCode, setAccessCode] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loading && player) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const trimmedCode = accessCode.trim();
    const trimmedName = displayName.trim();
    if (!trimmedCode) {
      setError('Vui lòng nhập mã truy cập.');
      return;
    }
    if (trimmedName.length < 2) {
      setError('Tên hiển thị cần ít nhất 2 kí tự.');
      return;
    }
    setSubmitting(true);
    try {
      await login(trimmedCode, trimmedName, true);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Không thể đăng nhập. Vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
            TP
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              Trường THPT Thái Phiên
            </p>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              THÁI PHIÊN QUIZ HUB
            </h1>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-600">
          Nền tảng ôn tập trắc nghiệm tương tác nhiều môn học dành cho học sinh THPT Thái Phiên.
          Nhập mã truy cập chung và tên hiển thị để bắt đầu.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="access-code" className="block text-sm font-medium text-slate-800">
              Mã truy cập chung
            </label>
            <input
              id="access-code"
              type="password"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              placeholder="Nhập mã truy cập chung"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent"
            />
          </div>

          <div>
            <label htmlFor="display-name" className="block text-sm font-medium text-slate-800">
              Tên hiển thị
            </label>
            <input
              id="display-name"
              type="text"
              maxLength={40}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Ví dụ: Nguyễn Minh Anh - 12A1"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="min-h-11 w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
          >
            {submitting ? 'Đang xác nhận...' : 'Vào ôn tập'}
          </button>
        </form>
      </div>

      <footer className="mt-6 text-center text-xs text-slate-500">
        <Link to="/admin" className="hover:text-slate-800 hover:underline">
          Trang quản trị
        </Link>
      </footer>
    </div>
  );
}
