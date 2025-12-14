"use client";

import { create } from 'zustand';
import type { UserProfile } from '../types/user';

type State = {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;
};

export const useUserStore = create<State>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile })
}));


