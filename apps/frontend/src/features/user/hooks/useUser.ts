"use client";

import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { useUserStore } from '../../../store/useUserStore';
import { fetchProfile } from '../services/userService';

export function useUser() {
  const { data: session, status } = useSession();
  const setProfile = useUserStore((state) => state.setProfile);
  const profile = useUserStore((state) => state.profile);

  const query = useQuery({
    queryKey: ['profile'],
    queryFn: fetchProfile,
    enabled: status === 'authenticated'
  });

  useEffect(() => {
    if (query.data) {
      setProfile(query.data);
    }
  }, [query.data, setProfile]);

  return {
    profile,
    isLoading: query.isLoading || status === 'loading',
    session
  };
}


