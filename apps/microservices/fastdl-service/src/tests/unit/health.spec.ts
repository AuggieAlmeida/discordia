import { FastifyInstance } from 'fastify';
import Fastify from 'fastify';
import healthRoutes from '../../routes/health.js';

describe('Health Routes', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = Fastify();
    await app.register(healthRoutes);
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/health',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.status).toBe('ok');
      expect(body.service).toBe('fastdl-service');
      expect(body.timestamp).toBeDefined();
      expect(body.uptime).toBeDefined();
    });
  });

  describe('GET /ready', () => {
    it('should return ready status', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/ready',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.status).toBe('ready');
      expect(body.service).toBe('fastdl-service');
      expect(body.timestamp).toBeDefined();
    });
  });
});
