import { X } from 'lucide-react';
import {
  ALLOWED_QUESTION_COUNTS,
  SUBJECT_MAP,
  type ScoringConfig,
  type SubjectId,
} from '@shared/types';
import { ScoringInfo } from './ScoringInfo';

interface QuestionCountModalProps {
  open: boolean;
  subject: SubjectId;
  approvedCount: number;
  scoringConfig: ScoringConfig;
  creating: boolean;
  error: string | null;
  hasActiveAttempt: boolean;
  onClose: () => void;
  onSelect: (count: number) => void;
}

const OPTION_DESCRIPTIONS: Record<(typeof ALLOWED_QUESTION_COUNTS)[number], string> = {
  20: 'Phiên ngắn gọn, tối đa 20 câu ngẫu nhiên',
  50: 'Luyện tập mở rộng, tối đa 50 câu ngẫu nhiên',
  70: 'Ôn tập chuyên sâu, tối đa 70 câu ngẫu nhiên',
  100: 'Toàn bộ ngân hàng xáo trộn (dừng lúc nào cũng được)',
};

export function QuestionCountModal({
  open,
  subject,
  approvedCount,
  scoringConfig,
  creating,
  error,
  hasActiveAttempt,
  onClose,
  onSelect,
}: QuestionCountModalProps) {
  if (!open) return null;

  const subjectMeta = SUBJECT_MAP[subject];
  const hasCustomFullOption =
    approvedCount > 0 && !(ALLOWED_QUESTION_COUNTS as readonly number[]).includes(approvedCount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="choose-count-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-accent">
              Môn {subjectMeta.name}
            </span>
            <h2 id="choose-count-title" className="mt-1.5 text-lg font-bold text-slate-900">
              Chọn giới hạn số câu cho phiên luyện tập
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Chấm điểm và xem giải thích ngay sau từng câu. Bạn có thể{' '}
              <strong>kết thúc và lưu kết quả bất cứ lúc nào</strong> (môn {subjectMeta.shortName}{' '}
              hiện có <strong>{approvedCount}</strong> câu đã duyệt).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={creating}
            aria-label="Đóng"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {hasActiveAttempt && (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800 sm:text-sm">
            Bạn đang có một phiên luyện tập chưa kết thúc. Bắt đầu phiên mới sẽ hủy phiên dang dở
            trước đó.
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </div>
        )}

        {approvedCount === 0 ? (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">
              Ngân hàng môn {subjectMeta.name} chưa có câu hỏi chính thức.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Cấu trúc môn học đã sẵn sàng. Giáo viên hoặc quản trị viên có thể thêm trực tiếp hoặc
              nhập ngân hàng câu hỏi từ JSON / CSV / Excel trong trang Quản trị.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {hasCustomFullOption && (
              <button
                type="button"
                disabled={creating}
                onClick={() => onSelect(approvedCount)}
                className="flex w-full flex-col items-start rounded-xl border border-accent bg-blue-50/50 p-4 text-left hover:bg-blue-50 disabled:opacity-50"
              >
                <span className="text-lg font-bold text-slate-900">
                  Tất cả {approvedCount} câu hiện có
                </span>
                <span className="mt-0.5 text-xs text-slate-600">
                  Xáo trộn toàn bộ ngân hàng môn {subjectMeta.shortName} (có thể dừng bất cứ lúc nào)
                </span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-3">
              {ALLOWED_QUESTION_COUNTS.map((count) => {
                const disabled = creating || approvedCount < count;
                return (
                  <button
                    key={count}
                    type="button"
                    disabled={disabled}
                    onClick={() => onSelect(count)}
                    className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-accent hover:bg-blue-50/40 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className="text-xl font-bold text-slate-900">{count} câu</span>
                    <span className="mt-1 text-xs leading-snug text-slate-600">
                      {approvedCount < count
                        ? `Cần tối thiểu ${count} câu`
                        : OPTION_DESCRIPTIONS[count]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-4">
          <ScoringInfo config={scoringConfig} />
        </div>
      </div>
    </div>
  );
}
