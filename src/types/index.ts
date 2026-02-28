export type MediaType = 'video' | 'image' | 'audio';

export type RiskLevel = 'low' | 'suspicious' | 'high';

export interface ExplainabilityItem {
  title: string;
  value: number;
  notes: string;
}

export interface ExtractedFrame {
  id: string;
  label: string;
  suspicious: boolean;
}

export interface AnalysisResult {
  verificationId: string;
  fileName: string;
  fileType: MediaType;
  credibilityScore: number;
  confidenceScore: number;
  riskLevel: RiskLevel;
  explainability: ExplainabilityItem[];
  extractedFrames: ExtractedFrame[];
  likelyManipulated: boolean;
  contentHash: string;
  timestamp: string;
}

export interface ReportPayload {
  analysis: AnalysisResult;
  platform: 'facebook' | 'instagram' | 'tiktok' | 'youtube';
  reportId: string;
  generatedAt: string;
  disclaimer: string;
}

export interface ActivityLogItem {
  id: string;
  action: string;
  verificationId: string;
  timestamp: string;
}
