import type { HTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '../../utils/cn';

type CardProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export const Card = ({ children, className, ...props }: CardProps) => (
  <div
    className={cn(
      'glass-card rounded-2xl border border-white/10 p-5 shadow-[0_0_30px_rgba(59,130,246,0.08)] backdrop-blur-xl',
      className,
    )}
    {...props}
  >
    {children}
  </div>
);
