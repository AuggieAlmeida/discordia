import { cn } from '../../utils/cn';

type LoaderProps = {
  className?: string;
};

export function Loader({ className }: LoaderProps) {
  return (
    <div className={cn('flex items-center gap-2 text-sm text-[var(--text-muted)]', className)}>
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--secondary)] opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--secondary)]" />
      </span>
      Carregando...
    </div>
  );
}


