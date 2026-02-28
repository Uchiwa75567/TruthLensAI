import type { AnalysisResult, MediaType, ReportPayload, RiskLevel } from '../types';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const randomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const randomHex = (size = 64) =>
  Array.from({ length: size }, () => Math.floor(Math.random() * 16).toString(16)).join('');

const getRiskLevel = (credibilityScore: number): RiskLevel => {
  if (credibilityScore < 40) return 'high';
  if (credibilityScore < 70) return 'suspicious';
  return 'low';
};

const framePool = ['00:01', '00:03', '00:06', '00:08', '00:11', '00:14', '00:18', '00:21'];

export const analyzeMedia = async (
  file: File,
  fileType: MediaType,
  onProgress: (value: number) => void,
): Promise<AnalysisResult> => {
  for (let i = 0; i <= 90; i += 10) {
    onProgress(i);
    await wait(140);
  }

  await wait(1000 + Math.random() * 1000);

  const credibilityScore = randomBetween(18, 95);
  const confidenceScore = randomBetween(75, 98);
  const riskLevel = getRiskLevel(credibilityScore);

  const explainability = [
    {
      title: 'Facial inconsistencies detected',
      value: randomBetween(8, 92),
      notes: 'Asymmetrical blinking patterns and boundary blending artifacts.',
    },
    {
      title: 'Temporal irregularities',
      value: randomBetween(10, 88),
      notes: 'Frame-to-frame transitions indicate non-natural motion continuity.',
    },
    {
      title: 'Synthetic artifact patterns',
      value: randomBetween(15, 93),
      notes: 'High-frequency spectral anomalies match known generative priors.',
    },
    {
      title: 'Audio waveform anomalies',
      value: randomBetween(12, 90),
      notes: 'Prosody drift and phase discontinuities detected in voiced segments.',
    },
  ];

  const likelyManipulated = credibilityScore < 40;

  const extractedFrames = framePool.map((label, index) => ({
    id: `${index + 1}`,
    label,
    suspicious: likelyManipulated ? index % 2 === 0 : index % 5 === 0,
  }));

  onProgress(100);

  return {
    verificationId: `TL-${Date.now().toString().slice(-8)}`,
    fileName: file.name,
    fileType,
    credibilityScore,
    confidenceScore,
    riskLevel,
    explainability,
    extractedFrames,
    likelyManipulated,
    contentHash: randomHex(),
    timestamp: new Date().toISOString(),
  };
};

export const generateModerationReport = async (
  payload: Omit<ReportPayload, 'reportId' | 'generatedAt' | 'disclaimer'>,
): Promise<ReportPayload> => {
  await wait(900);

  return {
    ...payload,
    reportId: `RP-${Date.now().toString().slice(-7)}`,
    generatedAt: new Date().toISOString(),
    disclaimer: 'AI-based assessment, not legal determination',
  };
};
