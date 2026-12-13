import { X } from 'lucide-react';
import type { AnswersMap, ClientQuestion } from '@shared/types';
import { getAnswerCompletionState } from '../lib/format';

interface QuestionNavigatorProps {
  questions: ClientQuestion[];
  answers: AnswersMap;
  currentIndex: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelect: (index: number) => void;
}

function GridContent({
  questions,
  answers,
  currentIndex,
  onSelect,
}: Omit<QuestionNavigatorProps, 'mobileOpen' | 'onCloseMobile'>) {
  return (
    <div>
      <div className="grid max-h-[60vh] grid-cols-5 gap-1.5 overflow-y-auto pr-0.5 sm:grid-cols-6 lg:grid-cols-5">
        {questions.map((q, idx) => {
          const state = getAnswerCompletionState(q, answers[q.id]);
          const isCurrent = idx === currentIndex;
          let classes = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
          if (state === 'complete') {
            classes = 'border-accent bg-accent text-white';
          } else if (state === 'partial') {
            classes = 'border-blue-300 bg-blue-50 text-accent';
          }
          if (isCurrent) {
            classes += ' ring-2 ring-slate-900 ring-offset-1';
          }
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelect(idx)}
              className={`h-9 rounded-md border text-xs font-semibold ${classes}`}
              aria-label={`Đi tới câu ${idx + 1}`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-slate-200 pt-3 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-xs bg-accent" /> Đã xong
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-xs border border-blue-300 bg-blue-50" /> Đang chọn dở
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-xs border border-slate-300 bg-white" /> Chưa làm
        </span>
      </div>
    </div>
  );
}

export function QuestionNavigator(props: QuestionNavigatorProps) {
  const { mobileOpen, onCloseMobile, onSelect, questions, answers, currentIndex } = props;

  return (
    <>
      {/* Desktop / tablet sidebar */}
      <aside className="hidden md:block">
        <div className="sticky top-20 rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-900">Danh sách câu hỏi</h3>
          <GridContent
            questions={questions}
            answers={answers}
            currentIndex={currentIndex}
            onSelect={onSelect}
          />
        </div>
      </aside>

      {/* Mobile drawer modal */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 sm:items-center sm:p-4 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Điều hướng nhanh câu hỏi"
        >
          <div className="w-full rounded-t-xl border border-slate-200 bg-white p-4 sm:max-w-md sm:rounded-xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Chọn nhanh câu hỏi ({questions.length} câu)
              </h3>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Đóng danh sách"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <GridContent
              questions={questions}
              answers={answers}
              currentIndex={currentIndex}
              onSelect={(idx) => {
                onSelect(idx);
                onCloseMobile();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
