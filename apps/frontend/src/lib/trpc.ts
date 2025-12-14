import { createTRPCProxyClient, httpBatchLink, loggerLink } from '@trpc/client';
import { backendUrl } from './env';

// Type placeholder - use 'any' to avoid strict type checking since backend router is not available at build time
export function createClient(token?: string) {
  return createTRPCProxyClient<any>({
    links: [
      loggerLink({
        enabled: () => process.env.NODE_ENV !== 'production'
      }),
      httpBatchLink({
        url: `${backendUrl()}/trpc`,
        headers() {
          return token ? { Authorization: `Bearer ${token}` } : {};
        }
      })
    ]
  });
}
