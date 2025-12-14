import { FastifyInstance } from 'fastify';

export default async function healthRoutes(fastify: FastifyInstance) {
  fastify.get('/health', async () => {
    return {
      status: 'ok',
      service: 'fastdl-service',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  });

  fastify.get('/ready', async () => {
    // Add readiness checks here (e.g., database connectivity)
    return {
      status: 'ready',
      service: 'fastdl-service',
      timestamp: new Date().toISOString(),
    };
  });
}
