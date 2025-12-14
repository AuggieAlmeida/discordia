"use client";

import { useEffect, useState } from 'react';
import { isServer } from '../utils/isServer';

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => {
    if (isServer()) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (isServer()) return;
    const media = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);
    media.addEventListener('change', handler);
    setMatches(media.matches);
    return () => media.removeEventListener('change', handler);
  }, [query]);

  return matches;
}


