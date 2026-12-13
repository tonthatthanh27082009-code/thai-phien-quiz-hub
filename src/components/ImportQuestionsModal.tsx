import { Upload, X } from 'lucide-react';
import { useEffect, useState, type ChangeEvent } from 'react';
import { SUBJECTS, type SubjectId } from '@shared/types';
import { api, ApiError, type ImportCommitResponse, type ImportPreviewResponse } from '../lib/api';

interface ImportQuestionsModalProps {
  open: boolean;
  defaultSubject: SubjectId;
  onClose: () => void;
  onImported: (result: ImportCommitResponse) => void;
}

export function ImportQuestionsModal({
  open,
  defaultSubject,
  onClose,
  onImported,
}: ImportQuestionsModalProps) {
  const [targetSubject, setTargetSubject] = useState<SubjectId>(defaultSubject);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<ImportPreviewResponse | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [committing, setCommitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTargetSubject(defaultSubject);
    }
  }, [defaultSubject, open]);

  if (!open) return null;

  function resetAndClose() {
    setFile(null);
    setPreview(null);
    setError(null);
    onClose();
  }

  async function runPreview(selectedFile: File, subject: SubjectId) {
    setPreview(null);
    setError(null);
    setLoadingPreview(true);
    try {
      const res = await api.previewImport(selectedFile, subject);
      setPreview(res);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Không thể phân tích file nhập.');
    } finally {
      setLoadingPreview(false);
    }
  }

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    if (!selected) {
      setPreview(null);
      return;
    }
    await runPreview(selected, targetSubject);
  }

  async function handleSubjectChange(next: SubjectId) {
    setTargetSubject(next);
    if (file) {
      await runPreview(file, next);
    }
  }

  async function handleCommit() {
    if (!file || committing) return;
    setCommitting(true);
    setError(null);
    try {
      const res = await api.commitImport(file, targetSubject);
      onImported(res);
      resetAndClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Nhập dữ liệu thất bại.');
    } finally {
      setCommitting(false);
    }
  }

  const validCount = preview ? preview.createCount + preview.updateCount : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 id="import-modal-title" className="text-base font-bold text-slate-900 sm:text-lg">
            Nhập câu hỏi hàng loạt (JSON / CSV / Excel)
          </h2>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Đóng"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Môn học mặc định (nếu file không ghi cột <code>subject</code>)
            </label>
            <select
              value={targetSubject}
              onChange={(e) => void handleSubjectChange(e.target.value as SubjectId)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.id})
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            <p>
              • Hỗ trợ file <strong>.json</strong>, <strong>.csv</strong> và <strong>.xlsx</strong>{' '}
              (có thể tải file mẫu bằng nút <em>Xuất JSON / CSV / Excel</em> ở trang quản trị).
            </p>
            <p className="mt-1">
              • Dữ liệu nhập sẽ thêm mới hoặc cập nhật theo <code>id</code>,{' '}
              <strong>không làm mất dữ liệu môn khác, lịch sử người chơi hay bảng xếp hạng</strong>.
            </p>
          </div>

          <div>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 py-6 text-center hover:border-accent">
              <Upload className="h-6 w-6 text-slate-400" />
              <span className="mt-2 text-sm font-semibold text-slate-800">
                {file ? file.name : 'Chọn file .json, .csv hoặc .xlsx'}
              </span>
              <span className="mt-1 text-xs text-slate-500">Tối đa 5 MB</span>
              <input
                type="file"
                accept=".json,.csv,.xlsx"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {loadingPreview && (
            <p className="text-center text-sm text-slate-600">Đang kiểm tra dữ liệu file...</p>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}

          {preview && (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center text-xs sm:text-sm">
                <div className="rounded-lg border border-green-200 bg-green-50 p-2.5">
                  <p className="text-slate-600">Thêm mới</p>
                  <p className="text-lg font-bold text-green-700">{preview.createCount}</p>
                </div>
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-2.5">
                  <p className="text-slate-600">Cập nhật</p>
                  <p className="text-lg font-bold text-accent">{preview.updateCount}</p>
                </div>
                <div className="rounded-lg border border-red-200 bg-red-50 p-2.5">
                  <p className="text-slate-600">Dòng lỗi</p>
                  <p className="text-lg font-bold text-red-700">{preview.errorCount}</p>
                </div>
              </div>

              <div className="max-h-60 overflow-y-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-3 py-2">Dòng</th>
                      <th className="px-3 py-2">ID</th>
                      <th className="px-3 py-2">Trạng thái</th>
                      <th className="px-3 py-2">Chi tiết</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {preview.rows.slice(0, 120).map((row) => (
                      <tr key={`${row.rowNumber}-${row.id}`}>
                        <td className="px-3 py-2 text-slate-500">{row.rowNumber}</td>
                        <td className="px-3 py-2 font-mono text-slate-800">{row.id}</td>
                        <td className="px-3 py-2">
                          {row.action === 'create' && (
                            <span className="rounded bg-green-100 px-1.5 py-0.5 font-semibold text-green-800">
                              Thêm mới
                            </span>
                          )}
                          {row.action === 'update' && (
                            <span className="rounded bg-blue-100 px-1.5 py-0.5 font-semibold text-accent">
                              Cập nhật
                            </span>
                          )}
                          {row.action === 'error' && (
                            <span className="rounded bg-red-100 px-1.5 py-0.5 font-semibold text-red-700">
                              Lỗi
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2 text-slate-600">
                          {row.errors.length > 0
                            ? row.errors.join(' ')
                            : (row.question?.questionText.slice(0, 75) ?? '')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2.5 border-t border-slate-200 px-5 py-3.5">
          <button
            type="button"
            onClick={resetAndClose}
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Đóng
          </button>
          <button
            type="button"
            disabled={!preview || validCount === 0 || committing}
            onClick={handleCommit}
            className="min-h-10 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
          >
            {committing ? 'Đang nhập...' : `Xác nhận nhập (${validCount} câu)`}
          </button>
        </div>
      </div>
    </div>
  );
}
