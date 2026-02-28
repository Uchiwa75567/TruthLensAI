import { cn } from '../../utils/cn';

export const LoadingSkeleton = ({ className }: { className?: string }) => (
  <div className={cn('animate-pulse rounded-xl bg-white/10', className)} />
);
