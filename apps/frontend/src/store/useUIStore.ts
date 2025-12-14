"use client";

import { create } from 'zustand';

type UITheme = 'dark' | 'light';

type State = {
  sidebarOpen: boolean;
  theme: UITheme;
  toggleSidebar: () => void;
  setTheme: (theme: UITheme) => void;
};

export const useUIStore = create<State>((set) => ({
  sidebarOpen: false,
  theme: 'dark',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme })
}));


