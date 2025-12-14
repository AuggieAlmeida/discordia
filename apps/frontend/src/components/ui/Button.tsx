import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../utils/cn';

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';

const variantStyles: Record<string, string> = {
  primary:
    'bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white shadow-lg shadow-[rgba(var(--shadow-primary),0.35)] hover:-translate-y-0.5',
  secondary:
    'border border-[var(--primary)]/40 bg-white/5 text-[var(--text)] hover:-translate-y-0.5 hover:bg-white/10',
  ghost:
    'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/5 focus-visible:outline-[var(--primary)]'
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variantStyles;
  asChild?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', asChild, type = 'button', ...props }, ref) => {
    const Component = asChild ? Slot : 'button';

    return (
      <Component
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], className)}
        {...(asChild ? props : { ...props, type })}
      />
    );
  }
);

Button.displayName = 'Button';


