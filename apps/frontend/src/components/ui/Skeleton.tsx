import { cn } from '../../utils/cn';

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-xl bg-gradient-to-r from-white/5 via-white/10 to-white/5',
        className,
      )}
    />
  );
}


