import request from 'supertest';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import staticPlugin from '@fastify/static';
import path from 'path';
import { env } from '../../config/env.js';
import healthRoutes from '../../routes/health.js';
import downloadRoutes from '../../routes/download.js';

describe('FastDL Service (e2e)', () => {
  let app: any;

  beforeAll(async () => {
    app = Fastify();

    // Register plugins
    await app.register(cors, { origin: env.CORS_ORIGIN });
    await app.register(helmet);
    await app.register(rateLimit, {
      max: env.RATE_LIMIT_MAX,
      timeWindow: env.RATE_LIMIT_WINDOW,
    });
    await app.register(staticPlugin, {
      root: path.join(__dirname, '../../../downloads'),
      prefix: '/downloads/',
    });

    // Register routes
    await app.register(healthRoutes);
    await app.register(downloadRoutes);

    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/health (GET)', async () => {
    const response = await request(app.server)
      .get('/health')
      .expect(200);

    expect(response.body.status).toBe('ok');
    expect(response.body.service).toBe('fastdl-service');
  });

  it('/api/files (GET)', async () => {
    const response = await request(app.server)
      .get('/api/files')
      .expect(200);

    expect(response.body).toHaveProperty('files');
    expect(Array.isArray(response.body.files)).toBe(true);
  });

  // Add more E2E tests for download functionality
  // These would test the full request/response cycle
});
