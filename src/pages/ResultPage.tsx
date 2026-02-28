import { AlertTriangle, Fingerprint } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { ExplainabilityPanel } from '../components/ExplainabilityPanel';
import { FramesGrid } from '../components/FramesGrid';
import { ReportSection } from '../components/ReportSection';
import { RiskBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useAppState } from '../context/AppStateContext';
import { formatDateTime, shortHash, toPercent } from '../utils/format';

export const ResultPage = () => {
  const { latestAnalysis } = useAppState();

  if (!latestAnalysis) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="space-y-6">
      {latestAnalysis.likelyManipulated && (
        <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200">
          <div className="mb-2 flex items-center gap-2 font-semibold">
            <AlertTriangle size={16} />
            This content has been automatically flagged by AI.
          </div>
          <p>Label: Likely Manipulated</p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <p className="mb-2 text-sm uppercase tracking-wide text-slate-400">Credibility Score</p>
          <h1 className="mb-4 text-6xl font-bold text-white">{toPercent(latestAnalysis.credibilityScore)}</h1>
          <div className="mb-5 flex items-center gap-3">
            <RiskBadge level={latestAnalysis.riskLevel} />
            <p className="text-sm text-slate-300">Confidence {toPercent(latestAnalysis.confidenceScore)}</p>
          </div>
          <div className="grid gap-3 text-sm text-slate-300 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="mb-1 text-xs text-slate-400">Verification ID</p>
              <p>{latestAnalysis.verificationId}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="mb-1 text-xs text-slate-400">Timestamp</p>
              <p>{formatDateTime(latestAnalysis.timestamp)}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="mb-1 text-xs text-slate-400">Content Hash</p>
              <p>{shortHash(latestAnalysis.contentHash)}</p>
            </div>
          </div>
        </Card>

        <Card className="h-fit">
          <div className="mb-3 flex items-center gap-2 text-electric-blue">
            <Fingerprint size={20} />
            <h3 className="font-semibold">Forensic Action</h3>
          </div>
          <p className="mb-4 text-sm text-slate-300">
            Generate moderation-ready output package with explainability, score evidence, and frame summaries.
          </p>
          <Button
            className="w-full"
            onClick={() => document.getElementById('report-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            Generate Forensic Report
          </Button>
        </Card>
      </div>

      <ExplainabilityPanel items={latestAnalysis.explainability} />
      <FramesGrid frames={latestAnalysis.extractedFrames} />
      <ReportSection analysis={latestAnalysis} />
    </div>
  );
};
