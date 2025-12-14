"use client";

import { useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { useAnalytics } from '../features/analytics/useAnalytics';

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: ErrorProps) {
  const { track } = useAnalytics();

  useEffect(() => {
    track('global_error', { message: error.message, digest: error.digest });
  }, [error, track]);

  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
        <div className="glass-card max-w-md space-y-4 p-8 text-center">
          <h2 className="text-2xl font-semibold">Ops! Algo deu errado.</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Nossa equipe já foi notificada. Você pode tentar novamente em instantes.
          </p>
          <Button onClick={reset}>Tentar novamente</Button>
        </div>
      </body>
    </html>
  );
}


