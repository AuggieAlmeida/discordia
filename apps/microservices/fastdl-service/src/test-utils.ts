import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import staticPlugin from '@fastify/static';
import path from 'path';
import { fileURLToPath } from 'url';
import healthRoutes from './routes/health.js';
import downloadRoutes from './routes/download.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function createTestServer() {
  const fastify = Fastify({
    logger: false, // Disable logging in tests
  });

  // Register plugins
  await fastify.register(cors, { origin: '*' });
  await fastify.register(helmet);
  await fastify.register(rateLimit, { max: 100, timeWindow: 900000 });

  // Serve static files from downloads directory
  await fastify.register(staticPlugin, {
    root: path.join(__dirname, '../downloads'),
    prefix: '/downloads/',
  });

  // Register routes
  await fastify.register(healthRoutes);
  await fastify.register(downloadRoutes);

  return fastify;
}
