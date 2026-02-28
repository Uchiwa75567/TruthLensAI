import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-electric-blue/85 border-electric-blue/80 text-white hover:bg-electric-blue hover:shadow-neon-blue',
  secondary:
    'bg-neon-purple/80 border-neon-purple/80 text-white hover:bg-neon-purple hover:shadow-neon-purple',
  ghost:
    'bg-white/5 border-white/20 text-slate-100 hover:border-electric-blue/70 hover:text-electric-blue',
  danger: 'bg-red-500/80 border-red-400 text-white hover:bg-red-500 hover:shadow-[0_0_18px_rgba(239,68,68,0.45)]',
};

export const Button = ({ className, variant = 'primary', ...props }: ButtonProps) => (
  <button
    className={cn(
      'inline-flex items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50',
      variantClasses[variant],
      className,
    )}
    {...props}
  />
);
