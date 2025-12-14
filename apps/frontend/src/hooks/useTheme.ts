"use client";

import { useCallback, useEffect, useState } from 'react';
import { isServer } from '../utils/isServer';

type Theme = 'dark' | 'light';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (isServer()) return 'dark';
    return (localStorage.getItem('discordia-theme') as Theme) ?? 'dark';
  });

  useEffect(() => {
    if (isServer()) return;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('discordia-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, setTheme, toggleTheme };
}


