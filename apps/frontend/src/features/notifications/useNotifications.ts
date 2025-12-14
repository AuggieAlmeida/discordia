"use client";

import { useToast } from '../../hooks/useToast';
import { useRealtime } from '../../hooks/useRealtime';

type NotificationPayload = {
  message: string;
  type?: 'success' | 'error' | 'info';
};

export function useNotifications() {
  const toast = useToast();

  useRealtime({
    channel: 'notifications',
    onMessage: (event) => {
      try {
        const payload = JSON.parse(event.data) as NotificationPayload;
        if (payload.type === 'success') toast.success(payload.message);
        else if (payload.type === 'error') toast.error(payload.message);
        else toast.info(payload.message);
      } catch (error) {
        console.error('Invalid notification payload', error);
      }
    }
  });

  return toast;
}


