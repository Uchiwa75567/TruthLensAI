import { LoaderCircle } from 'lucide-react';
import { demoMedia } from '../data/demoMedia';
import type { MediaType } from '../types';
import { cn } from '../utils/cn';
import { Card } from './ui/Card';

interface WebMediaSamplesProps {
  activeType: MediaType;
  onSelect: (url: string, type: MediaType, label: string) => void;
  loadingLabel: string | null;
}

export const WebMediaSamples = ({ activeType, onSelect, loadingLabel }: WebMediaSamplesProps) => {
  const filtered = demoMedia.filter((item) => item.type === activeType);

  return (
    <Card>
      <h3 className="mb-2 text-lg font-semibold text-white">Exemples web de demonstration</h3>
      <p className="mb-4 text-xs text-slate-400">Assets publics pour demo produit (source indiquee).</p>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.url, item.type, item.label)}
            disabled={Boolean(loadingLabel)}
            className={cn(
              'group overflow-hidden rounded-xl border border-white/10 bg-white/5 text-left transition-all hover:border-electric-blue/60 hover:shadow-neon-blue disabled:cursor-not-allowed disabled:opacity-60',
            )}
          >
            <div className="relative aspect-video bg-slate-900">
              {item.type === 'image' ? (
                <img src={item.url} alt={item.label} className="h-full w-full object-cover" loading="lazy" />
              ) : item.type === 'video' ? (
                <video src={item.url} className="h-full w-full object-cover" muted playsInline />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-r from-black to-zinc-800 p-3">
                  <audio src={item.url} controls className="w-full" />
                </div>
              )}
            </div>
            <div className="flex items-center justify-between gap-2 p-3">
              <div>
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-xs text-slate-400">Source: {item.source}</p>
              </div>
              {loadingLabel === item.label ? <LoaderCircle className="animate-spin text-electric-blue" size={16} /> : null}
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
};
