import { BookOpen, LogOut, MessageSquarePlus, Trophy, User } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSession } from '../context/SessionContext';

export function Header() {
  const { player, logout } = useSession();
  const navigate = useNavigate();
  const location = useLocation();

  async function handleLogout() {
    await logout();
    navigate('/access', { replace: true });
  }

  const isKnowledge = location.pathname.startsWith('/knowledge');
  const isLeaderboard = location.pathname.startsWith('/leaderboard');
  const isFeedback = location.pathname.startsWith('/feedback');

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-2 px-4 sm:gap-3">
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-slate-900 hover:text-accent sm:text-base"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
              TP
            </span>
            <span className="whitespace-nowrap">THÁI PHIÊN QUIZ HUB</span>
          </Link>

          {player && (
            <nav className="hidden items-center gap-1 md:flex">
              <Link
                to="/knowledge"
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  isKnowledge
                    ? 'bg-accent-light text-accent'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                Kiến thức
              </Link>
              <Link
                to="/leaderboard"
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  isLeaderboard
                    ? 'bg-accent-light text-accent'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Trophy className="h-3.5 w-3.5 shrink-0" />
                Bảng xếp hạng
              </Link>
              <Link
                to="/feedback"
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  isFeedback
                    ? 'bg-accent-light text-accent'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <MessageSquarePlus className="h-3.5 w-3.5 shrink-0" />
                Đóng góp ý kiến
              </Link>
            </nav>
          )}
        </div>

        {player && (
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <span
              className="inline-flex max-w-[120px] items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 sm:max-w-[180px] sm:text-sm"
              title={`Mã hồ sơ: ${player.playerId.slice(0, 8).toUpperCase()}`}
            >
              <User className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <span className="truncate">{player.displayName}</span>
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 sm:text-sm"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Đổi người chơi</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
