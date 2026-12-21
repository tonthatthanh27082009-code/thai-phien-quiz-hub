import { Play, X } from 'lucide-react';
import { useState } from 'react';
import {
  SUBJECT_MAP,
  type LessonId,
  type LessonQuestionCounts,
  type QuestionTypeFilter,
  type SubjectId,
} from '@shared/types';

interface PracticeLessonModalProps {
  open: boolean;
  subject: SubjectId;
  lessonKey: LessonId;
  lessonTitle: string;
  questionCounts: LessonQuestionCounts;
  creating: boolean;
  error: string | null;
  onStart: (questionType: QuestionTypeFilter, questionCount: number) => void;
  onClose: () => void;
}

export function PracticeLessonModal({
  open,
  subject,
  lessonTitle,
  questionCounts,
  creating,
  error,
  onStart,
  onClose,
}: PracticeLessonModalProps) {
  const [questionType, setQuestionType] = useState<QuestionTypeFilter>('all');

  if (!open) return null;

  const subjectMeta = SUBJECT_MAP[subject];
  const hasShortAnswer = (questionCounts.shortAnswer ?? 0) > 0;
  const availableForType =
    questionType === 'mcq'
      ? questionCounts.mcq
      : questionType === 'true_false'
        ? questionCounts.trueFalse
        : questionType === 'short_answer'
          ? (questionCounts.shortAnswer ?? 0)
          : questionCounts.total;

  const countChoices = [5, 10, 15, 20].filter((n) => n < availableForType);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="practice-lesson-modal-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-md bg-accent-light px-2 py-0.5 text-xs font-semibold text-accent">
              {subjectMeta.name} · Luyện theo bài
            </span>
            <h2
              id="practice-lesson-modal-title"
              className="mt-1.5 text-base font-bold text-slate-900 sm:text-lg"
            >
              {lessonTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Hệ thống chỉ rút câu hỏi thuộc đúng bài này, chấm điểm tức thì và lưu kết quả vào bảng xếp hạng {subjectMeta.name}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={creating}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            1. Chọn dạng câu hỏi
          </p>
          <div className={`mt-2 grid gap-2 ${hasShortAnswer ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
            {(
              [
                { id: 'all', label: hasShortAnswer ? 'Tất cả dạng' : 'Cả hai dạng', count: questionCounts.total },
                { id: 'mcq', label: 'ABCD', count: questionCounts.mcq },
                { id: 'true_false', label: 'Đúng / Sai', count: questionCounts.trueFalse },
                ...(hasShortAnswer
                  ? [
                      {
                        id: 'short_answer' as const,
                        label: 'Trả lời ngắn',
                        count: questionCounts.shortAnswer ?? 0,
                      },
                    ]
                  : []),
              ] as Array<{ id: QuestionTypeFilter; label: string; count: number }>
            ).map((item) => {
              const active = questionType === item.id;
              const disabled = item.count === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={disabled || creating}
                  onClick={() => setQuestionType(item.id)}
                  className={`rounded-lg border px-2.5 py-2.5 text-center transition ${
                    active
                      ? 'border-accent bg-accent-light text-accent'
                      : disabled
                        ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-semibold sm:text-sm">{item.label}</div>
                  <div className="mt-0.5 text-[11px] opacity-80">{item.count} câu</div>
                </button>
              );
            })}
          </div>
        </div>

        {availableForType === 0 ? (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
            Bài học này chưa có câu hỏi thuộc dạng đã chọn. Hãy chọn dạng khác.
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              2. Bắt đầu phiên luyện tập
            </p>
            <div className="mt-2 space-y-2">
              <button
                type="button"
                disabled={creating}
                onClick={() => onStart(questionType, availableForType)}
                className="flex w-full items-center justify-between rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-50"
              >
                <span className="inline-flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Luyện tất cả {availableForType} câu của bài
                </span>
                <span className="text-xs opacity-90">Đầy đủ</span>
              </button>

              {countChoices.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs text-slate-500">Hoặc luyện nhanh:</span>
                  {countChoices.map((n) => (
                    <button
                      key={n}
                      type="button"
                      disabled={creating}
                      onClick={() => onStart(questionType, n)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-accent hover:bg-accent-light/50 hover:text-accent disabled:opacity-50"
                    >
                      {n} câu
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {error && (
          <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </p>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={creating}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
