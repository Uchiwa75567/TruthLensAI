import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { ActivityLogItem, AnalysisResult } from '../types';

interface AppStateContextValue {
  analyses: AnalysisResult[];
  flaggedContent: AnalysisResult[];
  activity: ActivityLogItem[];
  latestAnalysis: AnalysisResult | null;
  setLatestAnalysis: (analysis: AnalysisResult | null) => void;
  addAnalysis: (analysis: AnalysisResult) => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export const AppStateProvider = ({ children }: { children: ReactNode }) => {
  const [analyses, setAnalyses] = useState<AnalysisResult[]>([]);
  const [flaggedContent, setFlaggedContent] = useState<AnalysisResult[]>([]);
  const [activity, setActivity] = useState<ActivityLogItem[]>([]);
  const [latestAnalysis, setLatestAnalysis] = useState<AnalysisResult | null>(null);

  const addAnalysis = (analysis: AnalysisResult) => {
    setAnalyses((prev) => [analysis, ...prev]);

    if (analysis.likelyManipulated) {
      setFlaggedContent((prev) => [analysis, ...prev]);
    }

    setActivity((prev) => [
      {
        id: crypto.randomUUID(),
        action: analysis.likelyManipulated ? 'Content auto-flagged by AI' : 'Media verified as low risk',
        verificationId: analysis.verificationId,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const value = useMemo(
    () => ({
      analyses,
      flaggedContent,
      activity,
      latestAnalysis,
      setLatestAnalysis,
      addAnalysis,
    }),
    [analyses, flaggedContent, activity, latestAnalysis],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
