import { useState } from 'react';
import { FileDown, Mail, Send } from 'lucide-react';
import { generateModerationReport } from '../services/mockAiService';
import type { AnalysisResult, ReportPayload } from '../types';
import { formatDateTime, toPercent } from '../utils/format';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Modal } from './ui/Modal';

const platforms: Array<ReportPayload['platform']> = ['facebook', 'instagram', 'tiktok', 'youtube'];

export const ReportSection = ({ analysis }: { analysis: AnalysisResult }) => {
  const [platform, setPlatform] = useState<ReportPayload['platform']>('facebook');
  const [report, setReport] = useState<ReportPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const createReport = async () => {
    setLoading(true);
    try {
      const generated = await generateModerationReport({ analysis, platform });
      setReport(generated);
      setOpenModal(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="scroll-mt-24" id="report-section">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Report Content</h3>
        <Button variant="ghost" className="gap-2">
          <FileDown size={16} />
          Download PDF (Mock)
        </Button>
      </div>

      <div className="mb-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
        <p className="mb-2">Moderation report preview:</p>
        <ul className="space-y-1 text-xs text-slate-400">
          <li>Credibility score: {toPercent(analysis.credibilityScore)}</li>
          <li>Confidence level: {toPercent(analysis.confidenceScore)}</li>
          <li>Highlighted frames: {analysis.extractedFrames.filter((frame) => frame.suspicious).length}</li>
          <li>Disclaimer: AI-based assessment, not legal determination</li>
        </ul>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {platforms.map((item) => (
          <Button
            key={item}
            variant={platform === item ? 'secondary' : 'ghost'}
            onClick={() => setPlatform(item)}
            className="capitalize"
          >
            {item}
          </Button>
        ))}
      </div>

      <Button onClick={createReport} className="gap-2" disabled={loading}>
        <Send size={16} />
        {loading ? 'Preparing Report...' : 'Prepare Report for Platform'}
      </Button>

      <Modal isOpen={openModal} title="Report Generated" onClose={() => setOpenModal(false)}>
        {report && (
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Report ID:</strong> {report.reportId}
            </p>
            <p>
              <strong className="text-white">Platform:</strong> {report.platform}
            </p>
            <p>
              <strong className="text-white">Generated:</strong> {formatDateTime(report.generatedAt)}
            </p>
            <p>
              <strong className="text-white">Disclaimer:</strong> {report.disclaimer}
            </p>
            <Button className="mt-2 gap-2" variant="secondary">
              <Mail size={16} />
              Simulate Email Dispatch
            </Button>
          </div>
        )}
      </Modal>
    </Card>
  );
};
