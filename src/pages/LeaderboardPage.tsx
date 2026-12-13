import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  DEFAULT_SCORING_CONFIG,
  SUBJECT_MAP,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  type ScoringConfig,
  type SubjectId,
} from '@shared/types';
import { Header } from '../components/Header';
import { ScoringInfo } from '../components/ScoringInfo';
import { api } from '../lib/api';
import { formatDateShort, formatDateTime, formatDuration, formatScore } from '../lib/format';

const PERIODS: { value: LeaderboardPeriod; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'week', label: 'Trong tuần' },
  { value: 'day', label: 'Trong ngày' },
];

const SUBJECT_TABS: { value: SubjectId | 'all'; label: string }[] = [
  { value: 'all', label: 'Tất cả môn' },
  { value: 'lich-su-12', label: 'Lịch sử 12' },
  { value: 'dia-ly-12', label: 'Địa lý 12' },
];

export function LeaderboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSubjectParam = searchParams.get('subject');
  const initialSubject: SubjectId | 'all' =
    initialSubjectParam === 'lich-su-12' || initialSubjectParam === 'dia-ly-12'
      ? initialSubjectParam
      : 'all';

  const [subject, setSubject] = useState<SubjectId | 'all'>(initialSubject);
  const [period, setPeriod] = useState<LeaderboardPeriod>('all');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [scoringConfig, setScoringConfig] = useState<ScoringConfig>(DEFAULT_SCORING_CONFIG);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function handleSelectSubject(next: SubjectId | 'all') {
    setSubject(next);
    if (next === 'all') {
      searchParams.delete('subject');
    } else {
      searchParams.set('subject', next);
    }
    setSearchParams(searchParams, { replace: true });
  }

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .getLeaderboard(period, subject)
      .then((res) => {
        if (cancelled) return;
        setEntries(res.entries);
        setScoringConfig(res.scoringConfig);
      })
      .catch(() => {
        if (!cancelled) setError('Không thể tải bảng xếp hạng. Vui lòng thử lại.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [period, subject]);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <Header />

      <main className="mx-auto max-w-4xl px-4 pt-6 sm:pt-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-accent sm:text-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Quay lại trang chủ
            </Link>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              BẢNG XẾP HẠNG
            </h1>
          </div>

          <div
            className="inline-flex self-start rounded-lg border border-slate-200 bg-white p-1 text-xs font-semibold sm:text-sm"
            role="tablist"
            aria-label="Lọc thời gian bảng xếp hạng"
          >
            {PERIODS.map((p) => (
              <button
                key={p.value}
                type="button"
                role="tab"
                aria-selected={period === p.value}
                onClick={() => setPeriod(p.value)}
                className={`rounded-md px-3.5 py-1.5 ${
                  period === p.value
                    ? 'bg-accent text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="mt-4 inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1 text-xs font-semibold sm:text-sm"
          role="tablist"
          aria-label="Lọc môn học trên bảng xếp hạng"
        >
          {SUBJECT_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={subject === tab.value}
              onClick={() => handleSelectSubject(tab.value)}
              className={`rounded-md px-3.5 py-1.5 ${
                subject === tab.value
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {loading ? (
            <div className="p-8 text-center text-sm text-slate-500">Đang tải bảng xếp hạng...</div>
          ) : error ? (
            <div className="p-8 text-center text-sm text-red-700">{error}</div>
          ) : entries.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Chưa có kết quả nào
              {subject !== 'all' ? ` cho môn ${SUBJECT_MAP[subject].name}` : ''} trong khoảng thời
              gian này.
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Hạng</th>
                      <th className="px-4 py-3">Tên người chơi</th>
                      <th className="px-4 py-3">Môn học</th>
                      <th className="px-4 py-3 text-right">Điểm số</th>
                      <th className="px-4 py-3 text-center">Số câu</th>
                      <th className="px-4 py-3 text-center">Thời gian</th>
                      <th className="px-4 py-3 text-right">Ngày thực hiện</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {entries.map((entry) => (
                      <tr
                        key={entry.attemptId}
                        className={entry.isCurrentPlayer ? 'bg-blue-50/60' : 'bg-white'}
                      >
                        <td className="px-4 py-3 font-bold text-slate-900">#{entry.rank}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-slate-900">{entry.displayName}</span>
                            {entry.isCurrentPlayer && (
                              <span className="rounded bg-accent px-1.5 py-0.5 text-[11px] font-semibold text-white">
                                Bạn
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                            {SUBJECT_MAP[entry.subject]?.shortName ?? entry.subject}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-accent">
                          {formatScore(entry.score)}
                        </td>
                        <td className="px-4 py-3 text-center text-slate-700">
                          {entry.totalQuestions} câu
                        </td>
                        <td className="px-4 py-3 text-center font-mono text-slate-700">
                          {formatDuration(entry.completionTime)}
                        </td>
                        <td
                          className="px-4 py-3 text-right text-slate-600"
                          title={formatDateTime(entry.completedAt)}
                        >
                          {formatDateShort(entry.completedAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile card list */}
              <ul className="divide-y divide-slate-200 sm:hidden">
                {entries.map((entry) => (
                  <li
                    key={entry.attemptId}
                    className={`flex items-center justify-between gap-3 px-4 py-3.5 ${
                      entry.isCurrentPlayer ? 'bg-blue-50/60' : 'bg-white'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="w-8 shrink-0 text-sm font-bold text-slate-900">
                        #{entry.rank}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {entry.displayName}{' '}
                          {entry.isCurrentPlayer && (
                            <span className="ml-1 rounded bg-accent px-1.5 py-0.5 text-[10px] font-semibold text-white">
                              Bạn
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          <span className="font-medium text-slate-700">
                            {SUBJECT_MAP[entry.subject]?.shortName ?? entry.subject}
                          </span>{' '}
                          · {entry.totalQuestions} câu · {formatDuration(entry.completionTime)} ·{' '}
                          {formatDateShort(entry.completedAt)}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-base font-bold text-accent">
                      {formatScore(entry.score)}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="mt-5">
          <ScoringInfo config={scoringConfig} />
        </div>
      </main>
    </div>
  );
}
