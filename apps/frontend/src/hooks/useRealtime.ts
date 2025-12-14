"use client";

import { useEffect, useRef } from 'react';
import { env } from '../lib/env';
import { logger } from '../lib/logger';

type UseRealtimeProps = {
  channel: string;
  onMessage: (payload: MessageEvent) => void;
};

export function useRealtime({ channel, onMessage }: UseRealtimeProps) {
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!env.BACKEND_URL) {
      logger.error('BACKEND_URL não configurado', {}, 'Realtime');
      return;
    }

    const ws = new WebSocket(`${env.BACKEND_URL.replace('http', 'ws')}/ws/${channel}`);
    socketRef.current = ws;

    ws.addEventListener('message', onMessage);
    ws.addEventListener('open', () => logger.info('Socket conectado', { channel }, 'Realtime'));
    ws.addEventListener('error', (error) => logger.error('Erro no socket', { error: (error as Event).type }, 'Realtime'));
    ws.addEventListener('close', (event) => logger.info('Socket desconectado', { code: event.code, reason: event.reason }, 'Realtime'));

    return () => {
      logger.debug('Fechando conexão WebSocket', { channel }, 'Realtime');
      ws.close();
    };
  }, [channel, onMessage]);
}


