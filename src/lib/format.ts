import type { ClientQuestion, StatementKey, UserAnswer } from '@shared/types';

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatScore(value: number): string {
  return value.toLocaleString('vi-VN', {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 1,
    maximumFractionDigits: 2,
  });
}

export function formatDateTime(iso: string | null): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateShort(iso: string | null): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

const STMT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

export function getAnswerCompletionState(
  question: ClientQuestion,
  answer: UserAnswer | undefined,
): 'empty' | 'partial' | 'complete' {
  if (!answer) return 'empty';
  if (question.questionType === 'mcq') {
    return typeof answer === 'string' ? 'complete' : 'empty';
  }
  if (question.questionType === 'true_false' && typeof answer === 'object' && !('mode' in answer)) {
    const filled = STMT_KEYS.filter((k) => typeof answer[k] === 'boolean').length;
    if (filled === 4) return 'complete';
    if (filled > 0) return 'partial';
  }
  if (question.questionType === 'short_answer' && typeof answer === 'object' && 'mode' in answer) {
    if (answer.mode === 'select_count') {
      return answer.selectedIds.length > 0 ? 'complete' : 'empty';
    }
    return answer.value.trim().length > 0 ? 'complete' : 'empty';
  }
  return 'empty';
}
