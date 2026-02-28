import { cn } from '../../utils/cn';
import type { RiskLevel } from '../../types';

const levelStyles: Record<RiskLevel, string> = {
  low: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
  suspicious: 'bg-yellow-500/15 text-yellow-300 border-yellow-400/40',
  high: 'bg-red-500/15 text-red-300 border-red-400/40',
};

const levelLabel: Record<RiskLevel, string> = {
  low: 'Low Risk',
  suspicious: 'Suspicious',
  high: 'High Risk',
};

export const RiskBadge = ({ level }: { level: RiskLevel }) => (
  <span className={cn('rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide', levelStyles[level])}>
    {levelLabel[level]}
  </span>
);
