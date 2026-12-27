import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardList,
  Download,
  EyeOff,
  Lock,
  LogOut,
  MessageSquareText,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
  Trophy,
  Upload,
  UserX,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  computeSmallestAccuracyStep,
  DEFAULT_SCORING_CONFIG,
  DIFFICULTY_LABELS,
  getLessonsBySubject,
  getLessonShortLabel,
  QUESTION_TYPE_LABELS,
  SHORT_ANSWER_MODE_LABELS,
  SOURCE_LABELS,
  SUBJECT_MAP,
  type AdminFeedbackStats,
  type AdminLeaderboardPlayerSummary,
  type DifficultyLevel,
  type LeaderboardEntry,
  type LessonId,
  type McqOptionKey,
  type Question,
  type QuestionSource,
  type QuestionType,
  type ReviewStatus,
  type ScoringConfig,
  type StatementKey,
  type SubjectId,
  type TfAnswer,
} from '@shared/types';
import { AdminEssaysSection } from '../components/AdminEssaysSection';
import { AdminFeedbackSection } from '../components/AdminFeedbackSection';
import { AdminHistoryRecallSection } from '../components/AdminHistoryRecallSection';
import { AdminKnowledgeSection } from '../components/AdminKnowledgeSection';
import { AdminNotificationsSection } from '../components/AdminNotificationsSection';
import { ChemText, formatCalculationDisplay } from '../components/ChemTextRenderer';
import { ImportQuestionsModal } from '../components/ImportQuestionsModal';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { QuestionFormModal } from '../components/QuestionFormModal';
import { api, ApiError, type BankStats } from '../lib/api';
import { formatDateTime, formatDuration, formatScore } from '../lib/format';

function hasMarkdownTable(text: string): boolean {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  for (let i = 0; i < lines.length - 1; i += 1) {
    if (lines[i].includes('|') && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1].trim())) {
      return true;
    }
  }
  return false;
}

const MCQ_KEYS: McqOptionKey[] = ['A', 'B', 'C', 'D'];
const STMT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];
const BANK_PAGE_SIZE = 25;

type DeleteLeaderboardConfirm =
  | { kind: 'attempt'; entry: LeaderboardEntry }
  | { kind: 'player'; player: AdminLeaderboardPlayerSummary; scopeSubject: SubjectId | 'all' };

export function AdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<
    | 'bank'
    | 'history-recall'
    | 'essays'
    | 'knowledge'
    | 'leaderboard'
    | 'feedback'
    | 'notifications'
    | 'settings'
  >('bank');
  const [newFeedbackCount, setNewFeedbackCount] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [stats, setStats] = useState<BankStats | null>(null);
  const [usage, setUsage] = useState<{ players: number; submittedAttempts: number }>({
    players: 0,
    submittedAttempts: 0,
  });
  const [loadingBank, setLoadingBank] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Bank filters
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('lich-su-12');
  const [lessonFilter, setLessonFilter] = useState<LessonId | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<QuestionType | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'all'>('all');
  const [sourceFilter, setSourceFilter] = useState<QuestionSource | 'all'>('all');
  const [reviewFilter, setReviewFilter] = useState<ReviewStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Bank modals
  const [formOpen, setFormOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [bankPage, setBankPage] = useState(1);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);
  const [bulkReviewing, setBulkReviewing] = useState(false);

  // Leaderboard management state
  const [lbSubjectFilter, setLbSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [lbSearch, setLbSearch] = useState('');
  const [lbEntries, setLbEntries] = useState<LeaderboardEntry[]>([]);
  const [lbPlayers, setLbPlayers] = useState<AdminLeaderboardPlayerSummary[]>([]);
  const [loadingLb, setLoadingLb] = useState(false);
  const [lbConfirm, setLbConfirm] = useState<DeleteLeaderboardConfirm | null>(null);
  const [deletingLb, setDeletingLb] = useState(false);

  // Settings tab state
  const [scoringConfig, setScoringConfig] = useState<ScoringConfig>(DEFAULT_SCORING_CONFIG);
  const [newAccessCode, setNewAccessCode] = useState('');
  const [currentAdminPassword, setCurrentAdminPassword] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);

  const checkSession = useCallback(async () => {
    try {
      const res = await api.getAdminSession();
      setAuthenticated(res.authenticated);
    } catch {
      setAuthenticated(false);
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const loadQuestions = useCallback(async () => {
    setLoadingBank(true);
    setErrorMsg(null);
    try {
      const res = await api.getAdminQuestions({
        subject: subjectFilter,
        lesson: lessonFilter,
        questionType: typeFilter,
        difficulty: difficultyFilter,
        source: sourceFilter,
        reviewStatus: reviewFilter,
        search: searchQuery,
      });
      setQuestions(res.questions);
      setBankPage(1);
      setSelectedQuestionIds([]);
      setStats(res.stats);
      setUsage(res.usage);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setAuthenticated(false);
      } else {
        setErrorMsg(err instanceof ApiError ? err.message : 'Không thể tải danh sách câu hỏi.');
      }
    } finally {
      setLoadingBank(false);
    }
  }, [
    difficultyFilter,
    lessonFilter,
    reviewFilter,
    searchQuery,
    sourceFilter,
    subjectFilter,
    typeFilter,
  ]);

  const loadLeaderboard = useCallback(async () => {
    setLoadingLb(true);
    setErrorMsg(null);
    try {
      const res = await api.getAdminLeaderboard({
        subject: lbSubjectFilter,
        search: lbSearch,
      });
      setLbEntries(res.entries);
      setLbPlayers(res.players);
      setUsage(res.usage);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setAuthenticated(false);
      } else {
        setErrorMsg(err instanceof ApiError ? err.message : 'Không thể tải bảng xếp hạng.');
      }
    } finally {
      setLoadingLb(false);
    }
  }, [lbSearch, lbSubjectFilter]);

  const loadSettings = useCallback(async () => {
    try {
      const res = await api.getAdminSettings();
      setScoringConfig(res.scoringConfig);
      setUsage(res.usage);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setAuthenticated(false);
      }
    }
  }, []);

  const loadFeedbackBadge = useCallback(async () => {
    try {
      const res = await api.getAdminFeedbackStats();
      setNewFeedbackCount(res.stats.newCount);
    } catch {
      // Ignore badge load errors; tab handles auth errors directly
    }
  }, []);

  const handleFeedbackStatsChange = useCallback((nextStats: AdminFeedbackStats) => {
    setNewFeedbackCount(nextStats.newCount);
  }, []);

  const handleAdminUnauthorized = useCallback(() => {
    setAuthenticated(false);
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    void loadFeedbackBadge();
  }, [authenticated, loadFeedbackBadge]);

  useEffect(() => {
    if (!authenticated) return;
    if (activeTab === 'bank') {
      void loadQuestions();
    } else if (activeTab === 'leaderboard') {
      void loadLeaderboard();
    } else if (activeTab === 'settings') {
      void loadSettings();
    }
  }, [activeTab, authenticated, loadLeaderboard, loadQuestions, loadSettings]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      await api.loginAdmin(password);
      setPassword('');
      setAuthenticated(true);
    } catch (err) {
      setLoginError(err instanceof ApiError ? err.message : 'Đăng nhập quản trị thất bại.');
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await api.logoutAdmin();
    setAuthenticated(false);
  }

  function handleChangeSubjectFilter(next: SubjectId | 'all') {
    setSubjectFilter(next);
    setLessonFilter('all');
  }

  async function handleSaveQuestion(payload: Record<string, unknown>, existingId: string | null) {
    if (existingId) {
      await api.updateQuestion(existingId, payload);
      setNotice(`Đã cập nhật câu hỏi ${existingId}.`);
    } else {
      const created = await api.createQuestion(payload);
      setNotice(`Đã thêm mới câu hỏi ${created.question.id}.`);
    }
    await loadQuestions();
  }

  async function handleQuickApprove(q: Question) {
    setErrorMsg(null);
    try {
      await api.updateQuestion(q.id, {
        ...q,
        reviewStatus: 'approved',
        reviewNote: null,
      });
      setNotice(`Đã duyệt câu hỏi ${q.id} vào ngân hàng chính thức.`);
      await loadQuestions();
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Không thể duyệt câu hỏi.');
    }
  }

  async function handleQuickHide(q: Question) {
    setErrorMsg(null);
    try {
      await api.updateQuestion(q.id, {
        ...q,
        reviewStatus: 'needs_review',
        reviewNote: q.reviewNote ?? 'Quản trị viên tạm ẩn khỏi phiên luyện tập',
      });
      setNotice(`Đã tạm ẩn câu hỏi ${q.id} khỏi phiên luyện tập học sinh.`);
      await loadQuestions();
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Không thể ẩn câu hỏi.');
    }
  }

  function toggleSelectQuestion(id: string) {
    setSelectedQuestionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  async function handleBulkReview(nextStatus: ReviewStatus) {
    if (selectedQuestionIds.length === 0 || bulkReviewing) return;
    setBulkReviewing(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      const res = await api.bulkReviewQuestions(
        {
          ids: selectedQuestionIds,
          reviewStatus: nextStatus,
          ...(nextStatus === 'approved' ? { reviewNote: null } : {}),
        },
        subjectFilter,
      );
      setNotice(
        nextStatus === 'approved'
          ? `Đã duyệt hàng loạt ${res.updatedCount} câu hỏi vào ngân hàng chính thức.`
          : `Đã chuyển hàng loạt ${res.updatedCount} câu hỏi sang trạng thái Cần kiểm tra (tạm ẩn).`,
      );
      setSelectedQuestionIds([]);
      await loadQuestions();
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Cập nhật hàng loạt thất bại.');
    } finally {
      setBulkReviewing(false);
    }
  }

  async function handleDeleteQuestion(id: string) {
    setErrorMsg(null);
    try {
      await api.deleteQuestion(id);
      setDeletingId(null);
      setNotice(`Đã xóa câu hỏi ${id} (lịch sử người chơi & bảng xếp hạng vẫn được giữ nguyên).`);
      await loadQuestions();
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Xóa câu hỏi thất bại.');
    }
  }

  async function handleConfirmDeleteLeaderboard() {
    if (!lbConfirm || deletingLb) return;
    setDeletingLb(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      if (lbConfirm.kind === 'attempt') {
        await api.deleteLeaderboardAttempt(lbConfirm.entry.attemptId);
        setNotice(
          `Đã xóa 1 lượt chơi của "${lbConfirm.entry.displayName}" (${formatScore(lbConfirm.entry.score)} điểm) khỏi bảng xếp hạng.`,
        );
      } else {
        const res = await api.deletePlayerLeaderboard(
          lbConfirm.player.playerId,
          lbConfirm.scopeSubject,
        );
        const scopeLabel =
          lbConfirm.scopeSubject === 'all'
            ? 'tất cả các môn'
            : `môn ${SUBJECT_MAP[lbConfirm.scopeSubject].name}`;
        setNotice(
          `Đã xóa toàn bộ ${res.deletedCount} thành tích của "${lbConfirm.player.displayName}" (${scopeLabel}) khỏi bảng xếp hạng.`,
        );
      }
      setLbConfirm(null);
      await loadLeaderboard();
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Không thể xóa thành tích.');
    } finally {
      setDeletingLb(false);
    }
  }

  async function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      const res = await api.updateAdminSettings({
        scoringConfig,
        ...(newAccessCode.trim() ? { newAccessCode: newAccessCode.trim() } : {}),
        ...(newAdminPassword ? { currentAdminPassword, newAdminPassword } : {}),
      });
      setScoringConfig(res.scoringConfig);
      setNewAccessCode('');
      setCurrentAdminPassword('');
      setNewAdminPassword('');
      const parts = ['Đã lưu cấu hình chấm điểm'];
      if (res.accessCodeUpdated) parts.push('đã cập nhật mã truy cập học sinh');
      if (res.adminPasswordUpdated) parts.push('đã đổi mật khẩu quản trị');
      setNotice(`${parts.join(', ')}.`);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Không thể lưu cấu hình.');
    } finally {
      setSavingSettings(false);
    }
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600">
        Đang kiểm tra quyền quản trị...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-accent">
            <Lock className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wide">
              Khu vực quản trị riêng biệt
            </span>
          </div>
          <h1 className="mt-2 text-xl font-bold text-slate-900">
            Quản trị THÁI PHIÊN QUIZ HUB
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Đăng nhập bằng mật khẩu quản trị để quản lý ngân hàng câu hỏi các môn học, quản lý bảng
            xếp hạng và điều chỉnh cấu hình hệ thống.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-slate-800">
                Mật khẩu quản trị
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu quản trị"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            {loginError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
              >
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="min-h-11 w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
            >
              {loggingIn ? 'Đang xác thực...' : 'Đăng nhập quản trị'}
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Quay lại trang ôn tập
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const smallestStep = computeSmallestAccuracyStep(
    scoringConfig.basePointsPerQuestion,
    scoringConfig.tfScoringMode,
  );
  const speedWarning = scoringConfig.speedBonusMax >= smallestStep;
  const activeSubjectLessons = getLessonsBySubject(subjectFilter);
  const modalDefaultSubject: SubjectId = subjectFilter === 'all' ? 'lich-su-12' : subjectFilter;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:text-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Trang ôn tập
            </Link>
            <h1 className="truncate text-sm font-bold text-slate-900 sm:text-base">
              QUẢN TRỊ – THÁI PHIÊN QUIZ HUB
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:text-sm"
          >
            <LogOut className="h-4 w-4" />
            Đăng xuất
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-1 text-xs font-semibold sm:text-sm">
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setActiveTab('bank');
              }}
              className={`rounded-md px-3.5 py-1.5 ${
                activeTab === 'bank'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ngân hàng câu hỏi
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setErrorMsg(null);
                setActiveTab('history-recall');
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 ${
                activeTab === 'history-recall'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Brain className="h-4 w-4" />
              Tự luận Sử 12
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setErrorMsg(null);
                setActiveTab('essays');
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 ${
                activeTab === 'essays'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Tự luận (Hóa &amp; Sinh)
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setErrorMsg(null);
                setActiveTab('knowledge');
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 ${
                activeTab === 'knowledge'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Tổng hợp kiến thức
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setActiveTab('leaderboard');
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 ${
                activeTab === 'leaderboard'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Trophy className="h-4 w-4" />
              Quản lý bảng xếp hạng
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setErrorMsg(null);
                setActiveTab('feedback');
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 ${
                activeTab === 'feedback'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquareText className="h-4 w-4" />
              Đóng góp từ học sinh
              {newFeedbackCount > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none font-bold ${
                    activeTab === 'feedback'
                      ? 'bg-white text-accent'
                      : 'bg-accent text-white'
                  }`}
                >
                  {newFeedbackCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setErrorMsg(null);
                setActiveTab('notifications');
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 ${
                activeTab === 'notifications'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bell className="h-4 w-4" />
              Quản lý thông báo
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setActiveTab('settings');
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 ${
                activeTab === 'settings'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Settings className="h-4 w-4" />
              Cấu hình hệ thống
            </button>
          </div>

          <p className="text-xs text-slate-500">
            Hồ sơ người chơi: <strong>{usage.players}</strong> · Lượt đã lưu trên BXH:{' '}
            <strong>{usage.submittedAttempts}</strong>
          </p>
        </div>

        {notice && (
          <div
            role="status"
            className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-2.5 text-sm text-green-800"
          >
            {notice}
          </div>
        )}
        {errorMsg && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700"
          >
            {errorMsg}
          </div>
        )}

        {activeTab === 'history-recall' && (
          <AdminHistoryRecallSection
            onNotice={setNotice}
            onError={setErrorMsg}
            onUnauthorized={handleAdminUnauthorized}
          />
        )}

        {activeTab === 'essays' && (
          <AdminEssaysSection
            onNotice={setNotice}
            onError={setErrorMsg}
            onUnauthorized={handleAdminUnauthorized}
          />
        )}

        {activeTab === 'knowledge' && (
          <AdminKnowledgeSection onNotice={setNotice} onError={setErrorMsg} />
        )}

        {activeTab === 'feedback' && (
          <AdminFeedbackSection
            onNotice={setNotice}
            onError={setErrorMsg}
            onUnauthorized={handleAdminUnauthorized}
            onStatsChange={handleFeedbackStatsChange}
          />
        )}

        {activeTab === 'notifications' && (
          <AdminNotificationsSection
            onNotice={setNotice}
            onError={setErrorMsg}
            onUnauthorized={handleAdminUnauthorized}
          />
        )}

        {activeTab === 'bank' && (
          <div className="mt-5 space-y-5">
            {/* Subject Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-semibold text-slate-500">Môn học:</span>
                {(['lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12', 'all'] as const).map(
                  (subj) => {
                    const countLabel =
                      subj === 'all'
                        ? stats
                          ? stats.subjectCounts['lich-su-12'] +
                            stats.subjectCounts['dia-ly-12'] +
                            (stats.subjectCounts['hoa-hoc-12'] ?? 0) +
                            (stats.subjectCounts['sinh-hoc-12'] ?? 0)
                          : ''
                        : stats
                          ? (stats.subjectCounts[subj] ?? 0)
                          : '';
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => handleChangeSubjectFilter(subj)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                          subjectFilter === subj
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {subj === 'all' ? 'Tất cả môn' : SUBJECT_MAP[subj].name}
                        {countLabel !== '' && (
                          <span className="ml-1.5 opacity-80">({countLabel})</span>
                        )}
                      </button>
                    );
                  },
                )}
              </div>
              <span className="text-xs text-slate-500">
                Ngân hàng từng môn độc lập, không trộn câu hỏi.
              </span>
            </div>

            {stats && (
              <section className="space-y-3">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">Câu hỏi đã duyệt</p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">{stats.approvedTotal}</p>
                    <p className="text-xs text-slate-500">
                      Đề cương: {stats.bySource.de_cuong} · Bổ sung: {stats.bySource.bo_sung}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">Trắc nghiệm 4 lựa chọn</p>
                    <p className="mt-1 text-2xl font-bold text-accent">{stats.approvedMcq}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">Đúng / Sai (4 ý)</p>
                    <p className="mt-1 text-2xl font-bold text-accent">{stats.approvedTrueFalse}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">Trả lời ngắn</p>
                    <p className="mt-1 text-2xl font-bold text-emerald-700">
                      {stats.approvedShortAnswer ?? 0}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">Tạm ẩn / Cần kiểm tra</p>
                    <p className="mt-1 text-2xl font-bold text-amber-700">
                      {stats.needsReviewTotal}
                    </p>
                    <p className="text-xs text-slate-500">Ẩn khỏi phiên luyện tập</p>
                  </div>
                </div>

                {subjectFilter !== 'all' && (
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Phân loại bài học / chủ đề – {SUBJECT_MAP[subjectFilter].name}
                    </h2>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                      {activeSubjectLessons.map((l) => {
                        const info = stats.byLesson[l.id] ?? {
                          approved: 0,
                          mcq: 0,
                          trueFalse: 0,
                          shortAnswer: 0,
                          needsReview: 0,
                        };
                        return (
                          <button
                            key={l.id}
                            type="button"
                            onClick={() =>
                              setLessonFilter((cur) => (cur === l.id ? 'all' : l.id))
                            }
                            className={`rounded-lg border p-2.5 text-left text-xs ${
                              lessonFilter === l.id
                                ? 'border-accent bg-blue-50'
                                : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate font-bold text-slate-900">
                                {l.shortLabel}
                              </span>
                              <span className="shrink-0 text-[11px] font-semibold text-accent">
                                {l.targetCount > 0
                                  ? `${info.approved}/${l.targetCount}`
                                  : `${info.approved}`}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] text-slate-500">
                              TN: {info.mcq} · Đ/S: {info.trueFalse}
                              {(info.shortAnswer ?? 0) > 0 ? ` · TLN: ${info.shortAnswer}` : ''}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            )}

            <section className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingQuestion(null);
                      setFormOpen(true);
                    }}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-hover sm:text-sm"
                  >
                    <Plus className="h-4 w-4" />
                    Thêm câu hỏi
                  </button>
                  <button
                    type="button"
                    onClick={() => setImportOpen(true)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 sm:text-sm"
                  >
                    <Upload className="h-4 w-4" />
                    Nhập JSON / CSV / Excel
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-slate-500">Xuất dữ liệu:</span>
                  {(['json', 'csv', 'xlsx'] as const).map((fmt) => (
                    <a
                      key={fmt}
                      href={`/api/admin/questions/export?format=${fmt}&subject=${subjectFilter}${reviewFilter !== 'all' ? `&reviewStatus=${reviewFilter}` : ''}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-semibold uppercase text-slate-700 hover:bg-slate-100"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {fmt}
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
                <div className="relative lg:col-span-2">
                  <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm theo ID, nội dung, nguồn..."
                    className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm"
                  />
                </div>

                <select
                  aria-label="Lọc theo bài học"
                  value={lessonFilter}
                  onChange={(e) => setLessonFilter(e.target.value as LessonId | 'all')}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
                >
                  <option value="all">Tất cả bài học</option>
                  {activeSubjectLessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.shortLabel}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Lọc theo loại câu hỏi"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as QuestionType | 'all')}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
                >
                  <option value="all">Tất cả loại câu</option>
                  <option value="mcq">Trắc nghiệm 4 lựa chọn</option>
                  <option value="true_false">Đúng / Sai</option>
                  <option value="short_answer">Trả lời ngắn</option>
                </select>

                <select
                  aria-label="Lọc theo mức độ"
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value as DifficultyLevel | 'all')}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
                >
                  <option value="all">Tất cả mức độ</option>
                  <option value="nhan_biet">Nhận biết</option>
                  <option value="thong_hieu">Thông hiểu</option>
                  <option value="van_dung">Vận dụng</option>
                </select>

                <select
                  aria-label="Lọc theo trạng thái duyệt"
                  value={reviewFilter}
                  onChange={(e) => setReviewFilter(e.target.value as ReviewStatus | 'all')}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="approved">Đã duyệt</option>
                  <option value="needs_review">Cần kiểm tra</option>
                </select>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    Đang hiển thị <strong>{questions.length}</strong> câu hỏi
                    {questions.length > BANK_PAGE_SIZE && (
                      <>
                        {' '}
                        (trang{' '}
                        <strong>
                          {Math.min(bankPage, Math.ceil(questions.length / BANK_PAGE_SIZE))}/
                          {Math.ceil(questions.length / BANK_PAGE_SIZE)}
                        </strong>
                        )
                      </>
                    )}
                  </span>
                  {questions.length > 0 && (() => {
                    const safePage = Math.min(
                      bankPage,
                      Math.max(1, Math.ceil(questions.length / BANK_PAGE_SIZE)),
                    );
                    const pageItems = questions.slice(
                      (safePage - 1) * BANK_PAGE_SIZE,
                      safePage * BANK_PAGE_SIZE,
                    );
                    const pageIds = pageItems.map((item) => item.id);
                    const allPageSelected =
                      pageIds.length > 0 &&
                      pageIds.every((id) => selectedQuestionIds.includes(id));
                    return (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (allPageSelected) {
                              setSelectedQuestionIds((prev) =>
                                prev.filter((id) => !pageIds.includes(id)),
                              );
                            } else {
                              setSelectedQuestionIds((prev) =>
                                Array.from(new Set([...prev, ...pageIds])),
                              );
                            }
                          }}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          {allPageSelected ? 'Bỏ chọn trang này' : `Chọn trang này (${pageIds.length})`}
                        </button>
                        {selectedQuestionIds.length > 0 && (
                          <>
                            <button
                              type="button"
                              disabled={bulkReviewing}
                              onClick={() => void handleBulkReview('approved')}
                              className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Duyệt hàng loạt ({selectedQuestionIds.length})
                            </button>
                            <button
                              type="button"
                              disabled={bulkReviewing}
                              onClick={() => void handleBulkReview('needs_review')}
                              className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-50"
                            >
                              <EyeOff className="h-3.5 w-3.5" />
                              Ẩn hàng loạt ({selectedQuestionIds.length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedQuestionIds([])}
                              className="rounded-md px-2 py-1 text-xs text-slate-500 hover:text-slate-900"
                            >
                              Hủy chọn
                            </button>
                          </>
                        )}
                      </div>
                    );
                  })()}
                </div>
                <select
                  aria-label="Lọc theo nguồn"
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value as QuestionSource | 'all')}
                  className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
                >
                  <option value="all">Mọi nguồn</option>
                  <option value="de_cuong">Đề cương</option>
                  <option value="bo_sung">Bổ sung (SGK)</option>
                </select>
              </div>
            </section>

            <section className="space-y-3">
              {loadingBank ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Đang tải ngân hàng câu hỏi...
                </div>
              ) : questions.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
                  {subjectFilter === 'dia-ly-12' ? (
                    <div className="mx-auto max-w-md space-y-1.5">
                      <p className="font-semibold text-slate-900">
                        Ngân hàng môn Địa lý 12 chưa có câu hỏi chính thức.
                      </p>
                      <p className="text-xs text-slate-500">
                        Nhấn <strong>Thêm câu hỏi</strong> hoặc <strong>Nhập JSON / CSV / Excel</strong>{' '}
                        phía trên sau khi có đề cương / SGK Địa lý 12 đã xác minh.
                      </p>
                    </div>
                  ) : (
                    'Không có câu hỏi nào khớp bộ lọc hiện tại.'
                  )}
                </div>
              ) : (
                questions
                  .slice(
                    (Math.min(bankPage, Math.max(1, Math.ceil(questions.length / BANK_PAGE_SIZE))) -
                      1) *
                      BANK_PAGE_SIZE,
                    Math.min(bankPage, Math.max(1, Math.ceil(questions.length / BANK_PAGE_SIZE))) *
                      BANK_PAGE_SIZE,
                  )
                  .map((q) => (
                  <article
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs">
                        <input
                          type="checkbox"
                          aria-label={`Chọn câu hỏi ${q.id}`}
                          checked={selectedQuestionIds.includes(q.id)}
                          onChange={() => toggleSelectQuestion(q.id)}
                          className="h-4 w-4 rounded border-slate-300 accent-accent"
                        />
                        <span className="font-mono font-bold text-slate-900">{q.id}</span>
                        <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-accent">
                          {SUBJECT_MAP[q.subject]?.shortName ?? q.subject}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                          {getLessonShortLabel(q.lesson)}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                          {QUESTION_TYPE_LABELS[q.questionType]}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                          {DIFFICULTY_LABELS[q.difficulty]}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                          {SOURCE_LABELS[q.source]}
                        </span>
                        {q.reviewStatus === 'approved' ? (
                          <span className="rounded bg-green-50 px-2 py-0.5 font-semibold text-green-700">
                            Đã duyệt
                          </span>
                        ) : (
                          <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
                            Cần kiểm tra
                          </span>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {q.reviewStatus === 'needs_review' ? (
                          <button
                            type="button"
                            onClick={() => handleQuickApprove(q)}
                            className="inline-flex items-center gap-1 rounded-lg border border-green-300 bg-green-50 px-2.5 py-1.5 text-xs font-semibold text-green-800 hover:bg-green-100"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Duyệt / Hiện
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleQuickHide(q)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                          >
                            <EyeOff className="h-3.5 w-3.5" />
                            Ẩn
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingQuestion(q);
                            setFormOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Sửa
                        </button>
                        {deletingId === q.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteQuestion(q.id)}
                              className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                            >
                              Xác nhận xóa
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingId(null)}
                              className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-600"
                            >
                              Hủy
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDeletingId(q.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Xóa
                          </button>
                        )}
                      </div>
                    </div>

                    {q.reviewNote && (
                      <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{q.reviewNote}</span>
                      </div>
                    )}

                    <p className="mt-3 text-sm font-semibold text-slate-900">
                      <ChemText text={q.questionText} />
                    </p>

                    {q.passage &&
                      (hasMarkdownTable(q.passage) ? (
                        <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50/80 p-2.5 text-xs">
                          <MarkdownRenderer content={q.passage} />
                        </div>
                      ) : (
                        <blockquote className="mt-2 rounded-lg border-l-4 border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-700">
                          <ChemText text={q.passage} />
                        </blockquote>
                      ))}

                    {q.media && q.media.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {q.media.map((m, idx) => (
                          <img
                            key={idx}
                            src={m.url}
                            alt={m.alt}
                            className="max-h-36 rounded-lg border border-slate-200 bg-white p-1"
                          />
                        ))}
                      </div>
                    )}

                    {q.questionType === 'mcq' && q.options && (
                      <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                        {MCQ_KEYS.map((k) => {
                          const isCorrect = q.correctAnswer === k;
                          return (
                            <div
                              key={k}
                              className={`rounded-md border px-3 py-1.5 text-xs ${
                                isCorrect
                                  ? 'border-green-300 bg-green-50 font-semibold text-green-900'
                                  : 'border-slate-200 bg-white text-slate-700'
                              }`}
                            >
                              <strong>{k}.</strong> <ChemText text={q.options![k]} />
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {q.questionType === 'true_false' && q.statements && (
                      <div className="mt-2.5 space-y-1">
                        {STMT_KEYS.map((k) => {
                          const isTrue = (q.correctAnswer as TfAnswer)[k];
                          return (
                            <div
                              key={k}
                              className="flex items-start justify-between gap-2 rounded-md border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs"
                            >
                              <span>
                                <strong>{k})</strong> <ChemText text={q.statements![k]} />
                              </span>
                              <span
                                className={`shrink-0 rounded px-1.5 py-0.5 font-semibold ${
                                  isTrue
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-700'
                                }`}
                              >
                                {isTrue ? 'Đúng' : 'Sai'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {q.questionType === 'short_answer' && q.shortAnswerConfig && (
                      <div className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 text-xs">
                        <p className="font-semibold text-emerald-900">
                          Chế độ: {SHORT_ANSWER_MODE_LABELS[q.shortAnswerConfig.mode]}
                          {q.shortAnswerConfig.mode === 'calculation' && (
                            <>
                              {' '}
                              · Đáp án:{' '}
                              <strong>
                                {formatCalculationDisplay(
                                  q.shortAnswerConfig.displayAnswer,
                                  q.shortAnswerConfig.unit,
                                )}
                              </strong>{' '}
                              (±{q.shortAnswerConfig.tolerance})
                            </>
                          )}
                          {q.shortAnswerConfig.mode === 'text' && (
                            <>
                              {' '}
                              · Đáp án:{' '}
                              <ChemText
                                text={q.shortAnswerConfig.displayAnswer}
                                preserveLineBreaks={false}
                              />
                            </>
                          )}
                        </p>
                        {q.shortAnswerConfig.mode === 'select_count' && (
                          <div className="mt-2 space-y-1">
                            {q.shortAnswerConfig.items.map((it) => (
                              <div
                                key={it.id}
                                className="flex flex-wrap items-center justify-between gap-2 rounded border border-slate-200 bg-white px-2.5 py-1"
                              >
                                <span>
                                  <strong>{it.id}.</strong> <ChemText text={it.label} />
                                </span>
                                <span
                                  className={`rounded px-1.5 py-0.5 font-semibold ${
                                    it.isCorrect
                                      ? 'bg-green-100 text-green-800'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {it.isCorrect ? 'Thỏa mãn' : 'Không thỏa mãn'}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
                      <strong>Lời giải:</strong> <ChemText text={q.explanation} />
                      <span className="mt-1 block text-[11px] text-slate-500">
                        Tham chiếu: {q.sourceRef}
                      </span>
                    </div>
                  </article>
                ))
              )}

              {questions.length > BANK_PAGE_SIZE && (() => {
                const totalPages = Math.ceil(questions.length / BANK_PAGE_SIZE);
                const safePage = Math.min(bankPage, totalPages);
                return (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
                    <span className="text-slate-600">
                      Hiển thị câu {(safePage - 1) * BANK_PAGE_SIZE + 1}–
                      {Math.min(safePage * BANK_PAGE_SIZE, questions.length)} trên tổng{' '}
                      <strong>{questions.length}</strong> câu
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => {
                          setBankPage(safePage - 1);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                      >
                        Trang trước
                      </button>
                      <span className="px-2 font-semibold text-slate-700">
                        {safePage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => {
                          setBankPage(safePage + 1);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                      >
                        Trang sau
                      </button>
                    </div>
                  </div>
                );
              })()}
            </section>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div className="mt-5 space-y-5">
            <section className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 sm:max-w-md">
                  <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={lbSearch}
                    onChange={(e) => setLbSearch(e.target.value)}
                    placeholder="Tìm theo tên người chơi hoặc mã hồ sơ..."
                    className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm"
                  />
                </div>

                <div className="inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 text-xs font-semibold">
                  {(['all', 'lich-su-12', 'dia-ly-12', 'hoa-hoc-12', 'sinh-hoc-12'] as const).map(
                    (subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setLbSubjectFilter(subj)}
                      className={`rounded-md px-3 py-1.5 ${
                        lbSubjectFilter === subj
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {subj === 'all' ? 'Tất cả môn' : SUBJECT_MAP[subj].name}
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Thao tác xóa chỉ xóa dữ liệu thành tích trên bảng xếp hạng trong SQLite, không ảnh
                hưởng ngân hàng câu hỏi hay tài khoản quản trị. Có thể chọn{' '}
                <strong>xóa từng lượt chơi</strong> hoặc{' '}
                <strong>xóa toàn bộ thành tích của một người chơi</strong>.
              </p>
            </section>

            {/* Section 1: Players summary (delete ALL achievements of a player) */}
            <section className="rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
                <h2 className="text-sm font-bold text-slate-900">
                  Theo người chơi ({lbPlayers.length}) – Xóa toàn bộ thành tích
                </h2>
              </div>

              {loadingLb ? (
                <div className="p-6 text-center text-sm text-slate-500">Đang tải...</div>
              ) : lbPlayers.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  Không có người chơi nào trên bảng xếp hạng khớp bộ lọc.
                </div>
              ) : (
                <ul className="divide-y divide-slate-200">
                  {lbPlayers.map((p) => (
                    <li
                      key={p.playerId}
                      className="flex flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-slate-900">{p.displayName}</span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
                            ID: {p.playerId.slice(0, 8).toUpperCase()}
                          </span>
                          {p.subjects.map((s) => (
                            <span
                              key={s}
                              className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-accent"
                            >
                              {SUBJECT_MAP[s]?.shortName ?? s}
                            </span>
                          ))}
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          {p.attemptCount} lượt trên BXH · Cao nhất{' '}
                          <strong className="text-slate-800">{formatScore(p.bestScore)}</strong>{' '}
                          điểm · Gần nhất {formatDateTime(p.latestCompletedAt)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setLbConfirm({
                            kind: 'player',
                            player: p,
                            scopeSubject: lbSubjectFilter,
                          })
                        }
                        className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <UserX className="h-3.5 w-3.5" />
                        Xóa toàn bộ thành tích
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Section 2: Individual submitted attempts (delete 1 single attempt) */}
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
                <h2 className="text-sm font-bold text-slate-900">
                  Chi tiết từng lượt chơi ({lbEntries.length}) – Xóa từng lượt
                </h2>
              </div>

              {loadingLb ? (
                <div className="p-6 text-center text-sm text-slate-500">Đang tải...</div>
              ) : lbEntries.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  Không có lượt chơi nào khớp bộ lọc.
                </div>
              ) : (
                <>
                  <div className="hidden overflow-x-auto sm:block">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                        <tr>
                          <th className="px-4 py-3">Hạng</th>
                          <th className="px-4 py-3">Người chơi</th>
                          <th className="px-4 py-3">Môn học</th>
                          <th className="px-4 py-3 text-right">Điểm</th>
                          <th className="px-4 py-3 text-center">Số câu</th>
                          <th className="px-4 py-3 text-center">Thời gian</th>
                          <th className="px-4 py-3">Ngày lưu</th>
                          <th className="px-4 py-3 text-right">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {lbEntries.map((entry) => (
                          <tr key={entry.attemptId} className="bg-white hover:bg-slate-50/70">
                            <td className="px-4 py-3 font-bold text-slate-900">#{entry.rank}</td>
                            <td className="px-4 py-3">
                              <p className="font-medium text-slate-900">{entry.displayName}</p>
                              <p className="font-mono text-[11px] text-slate-400">
                                {entry.playerId.slice(0, 8).toUpperCase()}
                              </p>
                            </td>
                            <td className="px-4 py-3">
                              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                                {SUBJECT_MAP[entry.subject]?.shortName ?? entry.subject}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-accent">
                              {formatScore(entry.score)}
                            </td>
                            <td className="px-4 py-3 text-center text-slate-700">
                              {entry.totalQuestions} câu
                            </td>
                            <td className="px-4 py-3 text-center font-mono text-slate-600">
                              {formatDuration(entry.completionTime)}
                            </td>
                            <td className="px-4 py-3 text-xs text-slate-500">
                              {formatDateTime(entry.completedAt)}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => setLbConfirm({ kind: 'attempt', entry })}
                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Xóa lượt này
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <ul className="divide-y divide-slate-200 sm:hidden">
                    {lbEntries.map((entry) => (
                      <li key={entry.attemptId} className="space-y-2 px-4 py-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900">
                              #{entry.rank} · {entry.displayName}
                            </p>
                            <p className="text-xs text-slate-500">
                              {SUBJECT_MAP[entry.subject]?.shortName ?? entry.subject} ·{' '}
                              {entry.totalQuestions} câu · {formatDuration(entry.completionTime)} ·{' '}
                              {formatDateTime(entry.completedAt)}
                            </p>
                          </div>
                          <span className="shrink-0 text-sm font-bold text-accent">
                            {formatScore(entry.score)}đ
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setLbConfirm({ kind: 'attempt', entry })}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Xóa lượt này
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          </div>
        )}

        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="mt-5 max-w-2xl space-y-5">
            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-base font-bold text-slate-900">Công thức tính điểm</h2>
              <p className="mt-1 text-xs text-slate-600">
                Áp dụng cho các phiên luyện tập mới của mọi môn học. Các lượt đã lưu trước đó giữ
                nguyên điểm và ảnh chụp cấu hình tại thời điểm làm bài.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Điểm cơ bản mỗi câu
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    step={0.5}
                    value={scoringConfig.basePointsPerQuestion}
                    onChange={(e) =>
                      setScoringConfig((c) => ({
                        ...c,
                        basePointsPerQuestion: Number(e.target.value) || 10,
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Cách chấm câu Đúng / Sai (4 ý)
                  </label>
                  <select
                    value={scoringConfig.tfScoringMode}
                    onChange={(e) =>
                      setScoringConfig((c) => ({
                        ...c,
                        tfScoringMode: e.target.value as ScoringConfig['tfScoringMode'],
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="graduated">
                      Lũy tiến THPT 2025 (10% / 25% / 50% / 100%)
                    </option>
                    <option value="equal">Chia đều theo ý (25% / 50% / 75% / 100%)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Mốc thời gian chuẩn mỗi câu (giây)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={300}
                    step={1}
                    value={scoringConfig.targetSecondsPerQuestion}
                    onChange={(e) =>
                      setScoringConfig((c) => ({
                        ...c,
                        targetSecondsPerQuestion: Number(e.target.value) || 30,
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Trần điểm thưởng tốc độ tối đa (0 = ưu tiên hoàn toàn kiến thức)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    step={0.05}
                    value={scoringConfig.speedBonusMax}
                    onChange={(e) =>
                      setScoringConfig((c) => ({
                        ...c,
                        speedBonusMax: Number(e.target.value),
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div
                className={`mt-4 rounded-lg border px-3.5 py-2.5 text-xs ${
                  speedWarning
                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                    : 'border-green-200 bg-green-50 text-green-800'
                }`}
              >
                Bước điểm chính xác nhỏ nhất hiện tại là{' '}
                <strong>{formatScore(smallestStep)} điểm</strong>.{' '}
                {speedWarning ? (
                  <span>
                    Cảnh báo: trần thưởng tốc độ ({formatScore(scoringConfig.speedBonusMax)}) lớn
                    hơn hoặc bằng bước điểm chính xác nhỏ nhất — nên đặt nhỏ hơn{' '}
                    <strong>{formatScore(smallestStep)}</strong> để tốc độ không lấn át độ chính
                    xác.
                  </span>
                ) : (
                  <span>
                    Hợp lệ: trần thưởng tốc độ ({formatScore(scoringConfig.speedBonusMax)} &lt;{' '}
                    {formatScore(smallestStep)}) đảm bảo độ chính xác luôn quyết định thứ hạng.
                  </span>
                )}
              </div>
            </section>

            <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-base font-bold text-slate-900">Bảo mật & mã truy cập</h2>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Đổi mã truy cập chung của học sinh (để trống nếu giữ nguyên)
                </label>
                <input
                  type="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                  value={newAccessCode}
                  onChange={(e) => setNewAccessCode(e.target.value)}
                  placeholder="Tối thiểu 4 kí tự (phân biệt hoa/thường)"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Mật khẩu quản trị hiện tại
                  </label>
                  <input
                    type="password"
                    value={currentAdminPassword}
                    onChange={(e) => setCurrentAdminPassword(e.target.value)}
                    placeholder="Nhập nếu muốn đổi mật khẩu"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Mật khẩu quản trị mới
                  </label>
                  <input
                    type="password"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="Tối thiểu 6 kí tự"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </section>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingSettings}
                className="min-h-11 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
              >
                {savingSettings ? 'Đang lưu...' : 'Lưu cấu hình'}
              </button>
            </div>
          </form>
        )}
      </main>

      <QuestionFormModal
        open={formOpen}
        defaultSubject={modalDefaultSubject}
        editingQuestion={editingQuestion}
        onClose={() => setFormOpen(false)}
        onSave={handleSaveQuestion}
      />

      <ImportQuestionsModal
        open={importOpen}
        defaultSubject={modalDefaultSubject}
        onClose={() => setImportOpen(false)}
        onImported={(res) => {
          setNotice(
            `Nhập hoàn tất: thêm mới ${res.created} câu, cập nhật ${res.updated} câu${res.skippedErrors > 0 ? `, bỏ qua ${res.skippedErrors} dòng lỗi` : ''}.`,
          );
          void loadQuestions();
        }}
      />

      {lbConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-lb-title"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6">
            <h2 id="delete-lb-title" className="text-lg font-bold text-slate-900">
              {lbConfirm.kind === 'attempt'
                ? 'Xác nhận xóa 1 lượt chơi'
                : 'Xác nhận xóa toàn bộ thành tích người chơi'}
            </h2>
            {lbConfirm.kind === 'attempt' ? (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Bạn sắp xóa <strong>1 lượt chơi</strong> của{' '}
                <strong className="text-slate-900">{lbConfirm.entry.displayName}</strong> (môn{' '}
                <strong>{SUBJECT_MAP[lbConfirm.entry.subject]?.name}</strong>,{' '}
                <strong>{formatScore(lbConfirm.entry.score)} điểm</strong>,{' '}
                {lbConfirm.entry.totalQuestions} câu) khỏi bảng xếp hạng. Các lượt chơi khác của
                người chơi này vẫn được giữ nguyên.
              </p>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Bạn sắp xóa{' '}
                <strong className="text-red-700">
                  toàn bộ {lbConfirm.player.attemptCount} thành tích
                </strong>{' '}
                của người chơi{' '}
                <strong className="text-slate-900">{lbConfirm.player.displayName}</strong> (ID:{' '}
                <code>{lbConfirm.player.playerId.slice(0, 8).toUpperCase()}</code>) thuộc phạm vi{' '}
                <strong>
                  {lbConfirm.scopeSubject === 'all'
                    ? 'tất cả các môn học'
                    : `môn ${SUBJECT_MAP[lbConfirm.scopeSubject].name}`}
                </strong>{' '}
                khỏi bảng xếp hạng.
              </p>
            )}
            <p className="mt-2 text-xs text-slate-500">
              Thao tác này không thể hoàn tác nhưng tuyệt đối không ảnh hưởng ngân hàng câu hỏi hay
              tài khoản quản trị.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deletingLb}
                onClick={() => setLbConfirm(null)}
                className="min-h-10 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={deletingLb}
                onClick={handleConfirmDeleteLeaderboard}
                className="min-h-10 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deletingLb ? 'Đang xóa...' : 'Xác nhận xóa'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
