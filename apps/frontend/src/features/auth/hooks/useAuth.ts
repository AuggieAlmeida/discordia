"use client";

import { useCallback, useMemo } from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';

export function useAuth() {
  const { status, data } = useSession();

  const isAuthenticated = status === 'authenticated';
  const isLoading = status === 'loading';
  const user = data?.user ?? null;

  const loginWithDiscord = useCallback(() => signIn('discord'), []);
  const loginWithCredentials = useCallback(
    async (email: string, password: string) => {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false
      });
      return result;
    },
    []
  );

  const logout = useCallback(() => signOut({ callbackUrl: '/' }), []);

  return useMemo(
    () => ({
      status,
      isAuthenticated,
      isLoading,
      user,
      loginWithDiscord,
      loginWithCredentials,
      logout
    }),
    [
      status,
      isAuthenticated,
      isLoading,
      user,
      loginWithDiscord,
      loginWithCredentials,
      logout
    ]
  );
}


