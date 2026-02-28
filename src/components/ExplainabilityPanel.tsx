import { Card } from './ui/Card';
import type { ExplainabilityItem } from '../types';

export const ExplainabilityPanel = ({ items }: { items: ExplainabilityItem[] }) => (
  <Card>
    <h3 className="mb-4 text-lg font-semibold text-white">AI Explainability Panel</h3>
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">{item.title}</p>
            <span className="text-sm text-electric-blue">{item.value}%</span>
          </div>
          <div className="mb-2 h-2 rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-electric-blue to-neon-purple"
              style={{ width: `${item.value}%` }}
            />
          </div>
          <p className="text-xs text-slate-400">{item.notes}</p>
        </div>
      ))}
    </div>
  </Card>
);
