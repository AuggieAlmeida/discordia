import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'glass-card relative overflow-hidden border border-white/10 p-6 text-sm text-[var(--text)]',
        className,
      )}
      {...props}
    />
  );
}


