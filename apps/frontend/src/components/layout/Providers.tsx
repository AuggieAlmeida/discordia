"use client";

import { PropsWithChildren, useState } from 'react';
import { SessionProvider } from 'next-auth/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTheme } from '../../hooks/useTheme';

export function Providers({ children }: PropsWithChildren) {
  const [queryClient] = useState(() => new QueryClient());
  const { theme } = useTheme();

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <div data-theme={theme}>{children}</div>
      </QueryClientProvider>
    </SessionProvider>
  );
}


