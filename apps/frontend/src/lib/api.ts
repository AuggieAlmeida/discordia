import { backendUrl } from './env';
import { logger } from './logger';

type RequestOptions = RequestInit & {
  authToken?: string;
  searchParams?: Record<string, string | number | undefined>;
};

export async function apiFetch<T>(
  path: string,
  { authToken, searchParams, headers, ...init }: RequestOptions = {}
): Promise<T> {
  const url = new URL(path.startsWith('http') ? path : `${backendUrl()}${path}`);
  const method = init.method || 'GET';
  const startTime = Date.now();

  logger.api.request(method, url.pathname);

  if (searchParams) {
    Object.entries(searchParams).forEach(([key, value]) => {
      if (typeof value !== 'undefined') {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString(), {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...headers
    }
  });

  const duration = Date.now() - startTime;

  if (!response.ok) {
    const errorText = await response.text();
    logger.api.error(method, url.pathname, response.status, errorText);
    throw new Error('Erro ao comunicar com o backend. Consulte os logs para detalhes.');
  }

  logger.api.success(method, url.pathname, duration);

  if (response.status === 204) {
    return null as T;
  }

  return response.json();
}


