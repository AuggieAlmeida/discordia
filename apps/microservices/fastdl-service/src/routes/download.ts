import { FastifyInstance } from 'fastify';
import fs from 'fs';
import path from 'path';
import { env } from '../config/env.js';

// JWT verification helper
async function verifyToken(token: string): Promise<any> {
  try {
    const response = await fetch(`${env.BACKEND_URL}/auth/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Invalid token');
    }

    return await response.json();
  } catch (error) {
    throw new Error('Authentication failed');
  }
}

// Path traversal protection
function isPathSafe(requestedPath: string, baseDir: string): boolean {
  const resolvedPath = path.resolve(baseDir, requestedPath);
  const normalizedPath = path.normalize(resolvedPath);

  // Check if the resolved path is within the base directory
  return normalizedPath.startsWith(baseDir) && !normalizedPath.includes('..');
}

export default async function downloadRoutes(fastify: FastifyInstance) {
  // Authentication hook for protected routes
  fastify.addHook('preHandler', async (request, reply) => {
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return reply.code(401).send({ error: 'Authentication required' });
    }

    const token = authHeader.substring(7);

    try {
      const user = await verifyToken(token);
      (request as any).user = user; // Attach user to request
    } catch (error) {
      return reply.code(401).send({ error: 'Invalid authentication token' });
    }
  });

  // List available files (protected)
  fastify.get('/api/files', async (_request, reply) => {
    try {
      const downloadsDir = path.resolve(env.DOWNLOADS_DIR);
      const files = fs.readdirSync(downloadsDir)
        .filter(file => {
          const filePath = path.join(downloadsDir, file);
          return fs.statSync(filePath).isFile();
        })
        .map(file => {
          const filePath = path.join(downloadsDir, file);
          const stats = fs.statSync(filePath);
          return {
            name: file,
            size: stats.size,
            modified: stats.mtime.toISOString(),
            url: `/downloads/${file}`,
          };
        });

      return { files };
    } catch (error) {
      fastify.log.error(error);
      reply.code(500);
      return { error: 'Failed to list files' };
    }
  });

  // Get file info (protected)
  fastify.get('/api/files/:filename', async (request, reply) => {
    const { filename } = request.params as { filename: string };

    try {
      const downloadsDir = path.resolve(env.DOWNLOADS_DIR);

      // Path traversal protection
      if (!isPathSafe(filename, downloadsDir)) {
        return reply.code(403).send({ error: 'Access denied: Invalid path' });
      }

      const filePath = path.join(downloadsDir, filename);

      if (!fs.existsSync(filePath)) {
        return reply.code(404).send({ error: 'File not found' });
      }

      const stats = fs.statSync(filePath);
      return {
        name: filename,
        size: stats.size,
        modified: stats.mtime.toISOString(),
        url: `/downloads/${filename}`,
      };
    } catch (error) {
      fastify.log.error(error);
      return reply.code(500).send({ error: 'Failed to get file info' });
    }
  });

  // Download file (protected)
  fastify.get('/api/download/:filename', async (request, reply) => {
    const { filename } = request.params as { filename: string };

    try {
      const downloadsDir = path.resolve(env.DOWNLOADS_DIR);

      // Path traversal protection
      if (!isPathSafe(filename, downloadsDir)) {
        return reply.code(403).send({ error: 'Access denied: Invalid path' });
      }

      const filePath = path.join(downloadsDir, filename);

      if (!fs.existsSync(filePath)) {
        return reply.code(404).send({ error: 'File not found' });
      }

      const stream = fs.createReadStream(filePath);
      reply.header('Content-Disposition', `attachment; filename="${filename}"`);
      reply.header('Content-Type', 'application/octet-stream');
      reply.header('Cache-Control', 'private, max-age=3600'); // Cache for 1 hour

      return reply.send(stream);
    } catch (error) {
      fastify.log.error(error);
      return reply.code(500).send({ error: 'Failed to download file' });
    }
  });
}
