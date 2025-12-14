import { Loader } from '../components/feedback/Loader';

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black/80">
      <Loader className="glass-card border border-white/10 px-6 py-4 shadow-xl" />
    </div>
  );
}


