import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const baseStyles =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] shadow-inner shadow-black/10 transition focus:border-[var(--primary)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(baseStyles, className)} {...props} />
));

Input.displayName = 'Input';


