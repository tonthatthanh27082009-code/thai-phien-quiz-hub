import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SessionProvider, useSession } from './context/SessionContext';
import { AccessPage } from './pages/AccessPage';
import { AdminPage } from './pages/AdminPage';
import { EssaysListPage } from './pages/EssaysListPage';
import { EssayStepPage } from './pages/EssayStepPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { HistoryEssaysPage } from './pages/HistoryEssaysPage';
import { HomePage } from './pages/HomePage';
import { KnowledgeHubPage } from './pages/KnowledgeHubPage';
import { KnowledgeLessonPage } from './pages/KnowledgeLessonPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { QuizPage } from './pages/QuizPage';
import { ResultPage } from './pages/ResultPage';

function RequirePlayer({ children }: { children: ReactNode }) {
  const { loading, player } = useSession();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600">
        Đang tải phiên làm việc...
      </div>
    );
  }
  if (!player) {
    return <Navigate to="/access" replace />;
  }
  return <>{children}</>;
}

export function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/access" element={<AccessPage />} />
          <Route
            path="/"
            element={
              <RequirePlayer>
                <HomePage />
              </RequirePlayer>
            }
          />
          <Route
            path="/quiz/:attemptId"
            element={
              <RequirePlayer>
                <QuizPage />
              </RequirePlayer>
            }
          />
          <Route
            path="/results/:attemptId"
            element={
              <RequirePlayer>
                <ResultPage />
              </RequirePlayer>
            }
          />
          <Route
            path="/leaderboard"
            element={
              <RequirePlayer>
                <LeaderboardPage />
              </RequirePlayer>
            }
          />
          <Route
            path="/knowledge"
            element={
              <RequirePlayer>
                <KnowledgeHubPage />
              </RequirePlayer>
            }
          />
          <Route
            path="/knowledge/:lessonId"
            element={
              <RequirePlayer>
                <KnowledgeLessonPage />
              </RequirePlayer>
            }
          />
          <Route
            path="/essays"
            element={
              <RequirePlayer>
                <EssaysListPage />
              </RequirePlayer>
            }
          />
          <Route
            path="/essays/:essayId"
            element={
              <RequirePlayer>
                <EssayStepPage />
              </RequirePlayer>
            }
          />
          <Route
            path="/history-essays"
            element={
              <RequirePlayer>
                <HistoryEssaysPage />
              </RequirePlayer>
            }
          />
          <Route
            path="/feedback"
            element={
              <RequirePlayer>
                <FeedbackPage />
              </RequirePlayer>
            }
          />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SessionProvider>
  );
}
