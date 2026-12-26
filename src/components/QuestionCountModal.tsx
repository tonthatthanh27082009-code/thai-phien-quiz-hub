import { ClipboardList, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ALLOWED_QUESTION_COUNTS,
  SUBJECT_MAP,
  type LessonQuestionCounts,
  type QuestionTypeFilter,
  type ScoringConfig,
  type SubjectId,
} from '@shared/types';
import { ScoringInfo } from './ScoringInfo';

interface QuestionCountModalProps {
  open: boolean;
  subject: SubjectId;
  approvedCount: number;
  typeCounts?: LessonQuestionCounts;
  essayCount?: number;
  scoringConfig: ScoringConfig;
  creating: boolean;
  error: string | null;
  hasActiveAttempt: boolean;
  onClose: () => void;
  onSelect: (count: number, questionType?: QuestionTypeFilter) => void;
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
  typeCounts,
  essayCount = 0,
  scoringConfig,
  creating,
  error,
  hasActiveAttempt,
  onClose,
  onSelect,
}: QuestionCountModalProps) {
  const [questionType, setQuestionType] = useState<QuestionTypeFilter>('all');

  useEffect(() => {
    if (open) {
      setQuestionType('all');
    }
  }, [open, subject]);

  if (!open) return null;

  const subjectMeta = SUBJECT_MAP[subject];
  const hasShortAnswer = (typeCounts?.shortAnswer ?? 0) > 0;
  const showTypePicker = Boolean(typeCounts && typeCounts.total > 0);

  const effectiveCount =
    !typeCounts || questionType === 'all'
      ? approvedCount
      : questionType === 'mcq'
        ? typeCounts.mcq
        : questionType === 'true_false'
          ? typeCounts.trueFalse
          : typeCounts.shortAnswer;

  const typeTabs: Array<{ id: QuestionTypeFilter; label: string; count: number }> = typeCounts
    ? [
        { id: 'all', label: 'Tất cả dạng', count: typeCounts.total },
        { id: 'mcq', label: '4 lựa chọn', count: typeCounts.mcq },
        { id: 'true_false', label: 'Đúng / Sai', count: typeCounts.trueFalse },
        ...(hasShortAnswer
          ? [{ id: 'short_answer' as const, label: 'Trả lời ngắn', count: typeCounts.shortAnswer }]
          : []),
      ]
    : [];

  const hasCustomFullOption =
    effectiveCount > 0 && !(ALLOWED_QUESTION_COUNTS as readonly number[]).includes(effectiveCount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="choose-count-title"
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-accent">
              Môn {subjectMeta.name}
            </span>
            <h2 id="choose-count-title" className="mt-1.5 text-lg font-bold text-slate-900">
              Chọn dạng câu hỏi và số câu ôn tập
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

        {showTypePicker && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Lọc theo dạng câu hỏi
            </p>
            <div
              className={`mt-2 grid gap-2 ${
                typeTabs.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
              }`}
            >
              {typeTabs.map((tab) => {
                const active = questionType === tab.id;
                const disabled = tab.count === 0;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    disabled={disabled || creating}
                    onClick={() => setQuestionType(tab.id)}
                    className={`rounded-lg border px-2.5 py-2 text-center transition ${
                      active
                        ? 'border-accent bg-blue-50 text-accent'
                        : disabled
                          ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{tab.label}</div>
                    <div className="mt-0.5 text-[11px] opacity-80">{tab.count} câu</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {effectiveCount === 0 ? (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">
              Chưa có câu hỏi chính thức phù hợp với bộ lọc đã chọn.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Giáo viên hoặc quản trị viên có thể thêm trực tiếp hoặc nhập ngân hàng câu hỏi trong
              trang Quản trị.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {hasCustomFullOption && (
              <button
                type="button"
                disabled={creating}
                onClick={() => onSelect(effectiveCount, questionType)}
                className="flex w-full flex-col items-start rounded-xl border border-accent bg-blue-50/50 p-4 text-left hover:bg-blue-50 disabled:opacity-50"
              >
                <span className="text-lg font-bold text-slate-900">
                  Tất cả {effectiveCount} câu hiện có
                </span>
                <span className="mt-0.5 text-xs text-slate-600">
                  Xáo trộn toàn bộ câu hỏi khớp bộ lọc môn {subjectMeta.shortName} (dừng lúc nào cũng
                  được)
                </span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-3">
              {ALLOWED_QUESTION_COUNTS.map((count) => {
                const disabled = creating || effectiveCount < count;
                return (
                  <button
                    key={count}
                    type="button"
                    disabled={disabled}
                    onClick={() => onSelect(count, questionType)}
                    className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-accent hover:bg-blue-50/40 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className="text-xl font-bold text-slate-900">{count} câu</span>
                    <span className="mt-1 text-xs leading-snug text-slate-600">
                      {effectiveCount < count
                        ? `Cần tối thiểu ${count} câu`
                        : OPTION_DESCRIPTIONS[count]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {subject === 'lich-su-12' && essayCount > 0 && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-emerald-950 sm:text-sm">
                <p className="font-bold">
                  Tự luận Lịch sử 12 – Câu 3 &amp; Câu 4 ({essayCount} câu)
                </p>
                <p className="mt-0.5 text-xs text-emerald-800">
                  Bản chi tiết, bản rút gọn có bảng đối chiếu và chế độ Luyện nhớ tự luận chọn ý.
                </p>
              </div>
              <Link
                to="/history-essays"
                onClick={onClose}
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <ClipboardList className="h-3.5 w-3.5" />
                Mở Tự luận &amp; Luyện nhớ
              </Link>
            </div>
          </div>
        )}

        {subject === 'hoa-hoc-12' && essayCount > 0 && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-emerald-950 sm:text-sm">
                <p className="font-bold">Dạng 4: Tự luận theo từng bước ({essayCount} bài)</p>
                <p className="mt-0.5 text-xs text-emerald-800">
                  Cân bằng phương trình, tính từng bước có gợi ý công thức và lưu tiến độ riêng.
                </p>
              </div>
              <Link
                to="/essays"
                onClick={onClose}
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <ClipboardList className="h-3.5 w-3.5" />
                Mở Tự luận từng bước
              </Link>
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
