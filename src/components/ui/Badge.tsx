import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: ReactNode;
  color?: string;       // Hex farbe für custom badges
  variant?: 'default' | 'success' | 'warn' | 'danger' | 'brand';
  size?: 'sm' | 'md';
  className?: string;
}

const variants = {
  default: 'bg-soft text-soft border-app',
  success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  warn:    'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  danger:  'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
  brand:   'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20'
};

const sizes = {
  sm: 'px-2 py-0.5 text-[10px] tracking-[.06em]',
  md: 'px-2.5 py-1 text-[11px] tracking-[.08em]'
};

export function Badge({ children, color, variant = 'default', size = 'md', className }: BadgeProps) {
  if (color) {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1 rounded-full font-bold uppercase border',
          sizes[size],
          className
        )}
        style={{
          background: `${color}18`,
          color: color,
          borderColor: `${color}33`
        }}
      >
        {children}
      </span>
    );
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-bold uppercase border',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}
