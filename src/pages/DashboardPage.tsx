import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileWarning } from 'lucide-react';
import { FileDropZone } from '../components/FileDropZone';
import { FilePreview } from '../components/FilePreview';
import { WebMediaSamples } from '../components/WebMediaSamples';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton';
import { useAnalysis } from '../hooks/useAnalysis';
import { useAppState } from '../context/AppStateContext';
import type { MediaType } from '../types';
import { urlToFile } from '../utils/webMedia';

const detectFileType = (file: File): MediaType => {
  if (file.type.startsWith('video/')) return 'video';
  if (file.type.startsWith('audio/')) return 'audio';
  return 'image';
};

export const DashboardPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<MediaType>('video');
  const [webLoadingLabel, setWebLoadingLabel] = useState<string | null>(null);
  const navigate = useNavigate();
  const { progress, isAnalyzing, runAnalysis } = useAnalysis();
  const { addAnalysis, setLatestAnalysis } = useAppState();

  const handleAnalyze = async () => {
    if (!file) return;
    const result = await runAnalysis(file, fileType);
    addAnalysis(result);
    setLatestAnalysis(result);
    navigate('/result');
  };

  const handleWebSample = async (url: string, type: MediaType, label: string) => {
    setWebLoadingLabel(label);
    try {
      const sampleFile = await urlToFile(url, type, label.toLowerCase().replace(/\s+/g, '-'));
      setFile(sampleFile);
      setFileType(type);
    } finally {
      setWebLoadingLabel(null);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <Card>
          <h2 className="mb-4 text-2xl font-semibold text-white">Upload & Analysis Dashboard</h2>
          <FileDropZone
            onFile={(incomingFile) => {
              setFile(incomingFile);
              setFileType(detectFileType(incomingFile));
            }}
          />
        </Card>
        <WebMediaSamples activeType={fileType} onSelect={handleWebSample} loadingLabel={webLoadingLabel} />

        {file && <FilePreview file={file} fileType={fileType} />}

        <Card>
          <p className="mb-3 text-sm text-slate-300">Select Media Type</p>
          <div className="mb-4 flex gap-2">
            {(['video', 'image', 'audio'] as MediaType[]).map((type) => (
              <Button key={type} variant={fileType === type ? 'secondary' : 'ghost'} onClick={() => setFileType(type)}>
                {type.toUpperCase()}
              </Button>
            ))}
          </div>

          {isAnalyzing && (
            <div className="mb-4 space-y-3">
              <p className="text-sm text-electric-blue">Analyzing media with forensic AI...</p>
              <ProgressBar value={progress} />
              <div className="grid gap-2 md:grid-cols-2">
                <LoadingSkeleton className="h-16" />
                <LoadingSkeleton className="h-16" />
              </div>
            </div>
          )}

          <Button onClick={handleAnalyze} disabled={!file || isAnalyzing} className="w-full py-3 text-base">
            {isAnalyzing ? `Analyzing... ${progress}%` : 'Start AI Analysis'}
          </Button>
        </Card>
      </div>

      <Card className="h-fit">
        <h3 className="mb-3 text-lg font-semibold text-white">Detection Engine</h3>
        <p className="mb-4 text-sm text-slate-300">
          Multi-modal model stack scans for visual tampering, synthetic textures, temporal anomalies, and speech
          artifacts.
        </p>
        <div className="rounded-xl border border-yellow-400/30 bg-yellow-500/10 p-3 text-sm text-yellow-200">
          <div className="mb-2 flex items-center gap-2 font-medium">
            <FileWarning size={16} />
            Auto-Flag Rule
          </div>
          <p>Credibility score below 40% triggers automatic manipulation flagging and moderation logging.</p>
        </div>
      </Card>
    </div>
  );
};
