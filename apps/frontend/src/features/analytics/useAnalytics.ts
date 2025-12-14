"use client";

import { useCallback } from 'react';
import { logger } from '../../lib/logger';

type EventPayload = Record<string, unknown>;

export function useAnalytics() {
  const track = useCallback((event: string, payload: EventPayload = {}) => {
    logger.info(`Analytics event: ${event}`, payload, 'Analytics');
    if (typeof window !== 'undefined' && (window as Record<string, any>).posthog) {
      (window as Record<string, any>).posthog.capture(event, payload);
    }
  }, []);

  return { track };
}


