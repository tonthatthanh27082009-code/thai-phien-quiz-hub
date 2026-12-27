import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  DEFAULT_SCORING_CONFIG,
  type PlayerSession,
  type ScoringConfig,
  type SubjectCounts,
} from '@shared/types';
import { api } from '../lib/api';

const EMPTY_COUNTS: SubjectCounts = {
  'lich-su-12': 0,
  'dia-ly-12': 0,
  'hoa-hoc-12': 0,
  'sinh-hoc-12': 0,
};

interface SessionContextValue {
  loading: boolean;
  player: PlayerSession | null;
  approvedQuestionCount: number;
  subjectCounts: SubjectCounts;
  knowledgeCounts: SubjectCounts;
  essayCounts: SubjectCounts;
  scoringConfig: ScoringConfig;
  refreshSession: () => Promise<void>;
  login: (accessCode: string, displayName: string, forceNewPlayer?: boolean) => Promise<void>;
  logout: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [player, setPlayer] = useState<PlayerSession | null>(null);
  const [approvedQuestionCount, setApprovedQuestionCount] = useState(0);
  const [subjectCounts, setSubjectCounts] = useState<SubjectCounts>(EMPTY_COUNTS);
  const [knowledgeCounts, setKnowledgeCounts] = useState<SubjectCounts>(EMPTY_COUNTS);
  const [essayCounts, setEssayCounts] = useState<SubjectCounts>(EMPTY_COUNTS);
  const [scoringConfig, setScoringConfig] = useState<ScoringConfig>(DEFAULT_SCORING_CONFIG);

  const refreshSession = useCallback(async () => {
    try {
      const data = await api.getSession();
      setPlayer(data.player);
      setApprovedQuestionCount(data.approvedQuestionCount);
      setSubjectCounts(data.subjectCounts ?? EMPTY_COUNTS);
      setKnowledgeCounts(data.knowledgeCounts ?? EMPTY_COUNTS);
      setEssayCounts(data.essayCounts ?? EMPTY_COUNTS);
      setScoringConfig(data.scoringConfig);
    } catch {
      setPlayer(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const login = useCallback(
    async (accessCode: string, displayName: string, forceNewPlayer = false) => {
      const data = await api.loginPlayer(accessCode, displayName, forceNewPlayer);
      setPlayer(data.player);
      setApprovedQuestionCount(data.approvedQuestionCount);
      setSubjectCounts(data.subjectCounts ?? EMPTY_COUNTS);
      setKnowledgeCounts(data.knowledgeCounts ?? EMPTY_COUNTS);
      setEssayCounts(data.essayCounts ?? EMPTY_COUNTS);
      setScoringConfig(data.scoringConfig);
    },
    [],
  );

  const logout = useCallback(async () => {
    await api.logoutPlayer();
    setPlayer(null);
  }, []);

  return (
    <SessionContext.Provider
      value={{
        loading,
        player,
        approvedQuestionCount,
        subjectCounts,
        knowledgeCounts,
        essayCounts,
        scoringConfig,
        refreshSession,
        login,
        logout,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside SessionProvider');
  return ctx;
}
