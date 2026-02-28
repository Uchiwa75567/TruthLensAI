import { Card } from './ui/Card';
import type { ExtractedFrame } from '../types';
import { cn } from '../utils/cn';

export const FramesGrid = ({ frames }: { frames: ExtractedFrame[] }) => (
  <Card>
    <h3 className="mb-4 text-lg font-semibold text-white">Extracted Frames</h3>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {frames.map((frame, index) => (
        <div
          key={frame.id}
          className={cn(
            'group relative aspect-video overflow-hidden rounded-xl border bg-slate-900',
            frame.suspicious
              ? 'border-red-400/80 shadow-[0_0_18px_rgba(239,68,68,0.4)]'
              : 'border-white/10 shadow-[0_0_16px_rgba(56,189,248,0.2)]',
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 opacity-90" />
          <p className="absolute left-2 top-2 rounded bg-black/50 px-2 py-1 text-xs text-slate-200">#{index + 1}</p>
          <p className="absolute bottom-2 left-2 rounded bg-black/50 px-2 py-1 text-xs text-slate-200">{frame.label}</p>
        </div>
      ))}
    </div>
  </Card>
);
