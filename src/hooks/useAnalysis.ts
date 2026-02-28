import { useState } from 'react';
import { analyzeMedia } from '../services/mockAiService';
import type { AnalysisResult, MediaType } from '../types';

export const useAnalysis = () => {
  const [progress, setProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const runAnalysis = async (file: File, fileType: MediaType): Promise<AnalysisResult> => {
    setIsAnalyzing(true);
    setProgress(0);

    try {
      return await analyzeMedia(file, fileType, setProgress);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return {
    progress,
    isAnalyzing,
    runAnalysis,
  };
};
