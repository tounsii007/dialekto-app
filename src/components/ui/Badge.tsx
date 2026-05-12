import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: ReactNode;
  color: string;        // hex farbe
  size?: 'sm' | 'md';
  className?: string;
}

const sizes = {
  sm: 'px-2 py-0.5 text-[10px] tracking-[.06em]',
  md: 'px-2.5 py-1 text-[11px] tracking-[.08em]'
};

export function Badge({ children, color, size = 'md', className }: BadgeProps) {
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
